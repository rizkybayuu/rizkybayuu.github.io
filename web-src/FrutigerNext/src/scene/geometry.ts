import {
  PANE_TL_B64,
  PANE_TL_INDICES,
  PANE_TL_VERTS,
  PANE_TR_B64,
  PANE_TR_INDICES,
  PANE_TR_VERTS,
} from './panesData';

/** Exact world-space transform of `Plane` from frutigernext.blend */
export const PANES_POSITION = [0.01339, 0.3171, 0.09132] as const;
export const PANES_ROTATION = [-0.37089, -0.29333, 0.05541] as const;

export interface ProceduralMeshData {
  positions: Float32Array;
  normals: Float32Array;
  colors: Float32Array;
  indices: Uint16Array;
  vertexCount: number;
  indexCount: number;
}

// Exact linear RGB values from GeometryNodeIndexSwitch -> wincol in frutigernext.blend
const COL_TL_VIOLET: readonly [number, number, number] = [0.1846, 0.0518, 0.8];
const COL_TR_EMERALD: readonly [number, number, number] = [0.053, 0.3448, 0.0338];
const COL_BL_ICEBLUE: readonly [number, number, number] = [0.1426, 0.2765, 0.692];
const COL_BR_LIME: readonly [number, number, number] = [0.3655, 0.5886, 0.0347];

function decodeBase64(b64: string): DataView {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new DataView(bytes.buffer);
}

function appendIsland(
  dv: DataView,
  vertCount: number,
  indexCount: number,
  mirrorZ180: boolean,
  col: readonly [number, number, number],
  positions: Float32Array,
  normals: Float32Array,
  colors: Float32Array,
  indices: Uint16Array,
  vOffset: number,
  iOffset: number
): void {
  const sign = mirrorZ180 ? -1 : 1;
  for (let i = 0; i < vertCount; i++) {
    const o = i * 9;
    const dst = (vOffset + i) * 3;
    positions[dst] = sign * dv.getInt16(o, true) * 1e-4;
    positions[dst + 1] = sign * dv.getInt16(o + 2, true) * 1e-4;
    positions[dst + 2] = dv.getInt16(o + 4, true) * 1e-4;

    normals[dst] = sign * (dv.getInt8(o + 6) / 127);
    normals[dst + 1] = sign * (dv.getInt8(o + 7) / 127);
    normals[dst + 2] = dv.getInt8(o + 8) / 127;

    colors[dst] = col[0];
    colors[dst + 1] = col[1];
    colors[dst + 2] = col[2];
  }

  const idxByteStart = vertCount * 9;
  for (let i = 0; i < indexCount; i++) {
    indices[iOffset + i] = vOffset + dv.getUint16(idxByteStart + i * 2, true);
  }
}

/**
 * Decodes the 2 symmetry-unique planar-optimized Blender pane islands (10 KB gzipped)
 * and mirrors them by 180 deg around Z into all 4 panes (1,364 verts total).
 */
export function createFrutigerPanesGeometry(): ProceduralMeshData {
  const totalVerts = (PANE_TL_VERTS + PANE_TR_VERTS) * 2;
  const totalIndices = (PANE_TL_INDICES + PANE_TR_INDICES) * 2;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);
  const indices = new Uint16Array(totalIndices);

  const tlView = decodeBase64(PANE_TL_B64);
  const trView = decodeBase64(PANE_TR_B64);

  let vOff = 0;
  let iOff = 0;

  // Pane 0: Top-Left Violet
  appendIsland(tlView, PANE_TL_VERTS, PANE_TL_INDICES, false, COL_TL_VIOLET, positions, normals, colors, indices, vOff, iOff);
  vOff += PANE_TL_VERTS;
  iOff += PANE_TL_INDICES;

  // Pane 1: Top-Right Emerald
  appendIsland(trView, PANE_TR_VERTS, PANE_TR_INDICES, false, COL_TR_EMERALD, positions, normals, colors, indices, vOff, iOff);
  vOff += PANE_TR_VERTS;
  iOff += PANE_TR_INDICES;

  // Pane 2: Bottom-Left Ice Blue (180-deg Z mirror of TR)
  appendIsland(trView, PANE_TR_VERTS, PANE_TR_INDICES, true, COL_BL_ICEBLUE, positions, normals, colors, indices, vOff, iOff);
  vOff += PANE_TR_VERTS;
  iOff += PANE_TR_INDICES;

  // Pane 3: Bottom-Right Lime (180-deg Z mirror of TL)
  appendIsland(tlView, PANE_TL_VERTS, PANE_TL_INDICES, true, COL_BR_LIME, positions, normals, colors, indices, vOff, iOff);

  return {
    positions,
    normals,
    colors,
    indices,
    vertexCount: totalVerts,
    indexCount: totalIndices,
  };
}

export interface DualChannelTextResult {
  canvas: HTMLCanvasElement;
  quadW: number;
  quadH: number;
}

/**
 * Computes a fast two-pass Euclidean-approximated Signed Distance Field (spread = ±14px)
 * from the crisp glyph alpha channel: 128 = contour, >128 = inside, <128 = outside.
 */
function buildSdfChannel(rgba: Uint8ClampedArray, w: number, h: number): Uint8Array {
  const n = w * h;
  const distOut = new Float32Array(n);
  const distIn = new Float32Array(n);
  const INF = 1e5;

  for (let i = 0; i < n; i++) {
    const inside = rgba[i * 4 + 3] >= 128;
    distOut[i] = inside ? 0 : INF;
    distIn[i] = inside ? INF : 0;
  }

  const sweep = (d: Float32Array): void => {
    const diag = Math.SQRT2;
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        const idx = row + x;
        let v = d[idx];
        if (x > 0) v = Math.min(v, d[idx - 1] + 1);
        if (y > 0) {
          v = Math.min(v, d[idx - w] + 1);
          if (x > 0) v = Math.min(v, d[idx - w - 1] + diag);
          if (x + 1 < w) v = Math.min(v, d[idx - w + 1] + diag);
        }
        d[idx] = v;
      }
    }
    for (let y = h - 1; y >= 0; y--) {
      const row = y * w;
      for (let x = w - 1; x >= 0; x--) {
        const idx = row + x;
        let v = d[idx];
        if (x + 1 < w) v = Math.min(v, d[idx + 1] + 1);
        if (y + 1 < h) {
          v = Math.min(v, d[idx + w] + 1);
          if (x + 1 < w) v = Math.min(v, d[idx + w + 1] + diag);
          if (x > 0) v = Math.min(v, d[idx + w - 1] + diag);
        }
        d[idx] = v;
      }
    }
  };

  sweep(distOut);
  sweep(distIn);

  const out = new Uint8Array(n);
  const spread = 14;
  for (let i = 0; i < n; i++) {
    const sd = distIn[i] > 0 ? distIn[i] - 0.5 : -(distOut[i] - 0.5);
    const val = Math.round(128 + (sd / spread) * 127);
    out[i] = val < 0 ? 0 : val > 255 ? 255 : val;
  }
  return out;
}

/**
 * Renders 3-channel RGBA canvas texture for 3D parallax extruded glass typography:
 *   R = crisp glyph alpha mapped pixel-accurately to Blender world bounds (targetW x targetH)
 *   G = smooth Signed Distance Field (128 = contour) for 3D extrusion & edge light bias
 *   B = wide optical caustic / glare halo alpha
 */
export function renderDualChannelTextCanvas(
  text: string,
  fontSizePx: number,
  targetW: number,
  targetH: number,
  width: number,
  height: number,
  target?: HTMLCanvasElement
): DualChannelTextResult {
  const out = target ?? document.createElement('canvas');
  out.width = width;
  out.height = height;

  const padX = Math.round(width * 0.10);
  const padY = Math.round(height * 0.18);
  const boxW = width - 2 * padX;
  const boxH = height - 2 * padY;
  const quadW = targetW * (width / boxW);
  const quadH = targetH * (height / boxH);

  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = width;
  rawCanvas.height = height;
  const rCtx = rawCanvas.getContext('2d');

  const sharpCanvas = document.createElement('canvas');
  sharpCanvas.width = width;
  sharpCanvas.height = height;
  const sCtx = sharpCanvas.getContext('2d');

  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = width;
  haloCanvas.height = height;
  const hCtx = haloCanvas.getContext('2d');

  const oCtx = out.getContext('2d');
  if (!rCtx || !sCtx || !hCtx || !oCtx) {
    return { canvas: out, quadW, quadH };
  }

  const font = `400 ${fontSizePx}px "Fira Sans", system-ui, sans-serif`;
  rCtx.font = font;
  (rCtx as CanvasRenderingContext2D & { fontKerning?: string }).fontKerning = 'none';
  rCtx.textAlign = 'center';
  rCtx.textBaseline = 'middle';
  rCtx.lineJoin = 'round';
  rCtx.lineWidth = Math.max(1, Math.round(fontSizePx * 0.004));
  rCtx.strokeStyle = '#ffffff';
  rCtx.strokeText(text, width * 0.5, height * 0.5);
  rCtx.fillStyle = '#ffffff';
  rCtx.fillText(text, width * 0.5, height * 0.5);

  const rawPixels = rCtx.getImageData(0, 0, width, height).data;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    const rowOff = y * width * 4;
    for (let x = 0; x < width; x++) {
      if (rawPixels[rowOff + x * 4 + 3] > 6) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX >= minX && maxY >= minY) {
    const inkW = maxX - minX + 1;
    const inkH = maxY - minY + 1;

    sCtx.imageSmoothingEnabled = true;
    sCtx.imageSmoothingQuality = 'high';
    sCtx.drawImage(rawCanvas, minX, minY, inkW, inkH, padX, padY, boxW, boxH);

    hCtx.imageSmoothingEnabled = true;
    hCtx.imageSmoothingQuality = 'high';
    hCtx.shadowColor = '#ffffff';
    hCtx.shadowBlur = 16;
    hCtx.drawImage(rawCanvas, minX, minY, inkW, inkH, padX, padY, boxW, boxH);
  }

  const sharpData = sCtx.getImageData(0, 0, width, height).data;
  const haloData = hCtx.getImageData(0, 0, width, height).data;
  const sdfData = buildSdfChannel(sharpData, width, height);
  const outImg = oCtx.createImageData(width, height);
  const dst = outImg.data;

  for (let i = 0, p = 0; i < dst.length; i += 4, p++) {
    dst[i] = sharpData[i + 3];
    dst[i + 1] = sdfData[p];
    dst[i + 2] = haloData[i + 3];
    dst[i + 3] = 255;
  }
  oCtx.putImageData(outImg, 0, 0);
  return { canvas: out, quadW, quadH };
}
