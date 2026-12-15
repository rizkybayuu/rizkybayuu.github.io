import {
  PANES_POSITION,
  PANES_ROTATION,
  createFrutigerPanesGeometry,
  renderDualChannelTextCanvas,
} from './geometry';
import {
  clamp,
  createMat3,
  createMat4,
  lerp,
  mat3NormalFromMat4,
  mat4FromTRSEulerXYZ,
  mat4Identity,
  mat4LookAt,
  mat4Multiply,
  mat4Perspective,
} from './math';
import {
  BLOOM_BLUR_SHADER,
  COMPOSITE_AGX_SHADER,
  FLOOR_FRAGMENT_SHADER,
  FLOOR_VERTEX_SHADER,
  PANES_FRAGMENT_SHADER,
  PANES_VERTEX_SHADER,
  POST_VERTEX_SHADER,
  TEXT_FRAGMENT_SHADER,
  TEXT_VERTEX_SHADER,
} from './shaders';

export type LightMode = 'cursor' | 'orbit' | 'static';
export type PaletteMode = 'frutiger' | 'luna';
export type ThemeMode = 'dark' | 'light';

export interface SceneCallbacks {
  onLoaded?: () => void;
  onError?: (reason: string) => void;
}

const DEFAULT_LIGHT_X = 0.0134;
const DEFAULT_LIGHT_Y = 0.3171;
const DEFAULT_LIGHT_DEPTH = 0.18;
const DEFAULT_INTENSITY = 1.05;
const CAMERA_Z = 13.9486;
const BASE_FOV_DEG = 22.895;
const DEG_TO_RAD = Math.PI / 180;

const FRUTIGER_TEXT_W = 1.8215;
const FRUTIGER_TEXT_H = 0.5253;
const NEXT_TEXT_W = 0.6994;
const NEXT_TEXT_H = 0.2487;

interface ProgramHandle {
  program: WebGLProgram;
  attrs: Record<string, number>;
  uniforms: Record<string, WebGLUniformLocation | null>;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create WebGL shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || 'Unknown shader compile error';
    gl.deleteShader(shader);
    throw new Error(log);
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vsSource: string,
  fsSource: string,
  attrNames: string[],
  uniformNames: string[]
): ProgramHandle {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to create WebGL program');

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) || 'Unknown program link error';
    gl.deleteProgram(program);
    throw new Error(log);
  }

  const attrs: Record<string, number> = {};
  for (const name of attrNames) {
    attrs[name] = gl.getAttribLocation(program, name);
  }

  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (const name of uniformNames) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }

  return { program, attrs, uniforms };
}

function createBuffer(
  gl: WebGLRenderingContext,
  target: number,
  data: ArrayBufferView
): WebGLBuffer {
  const buf = gl.createBuffer();
  if (!buf) throw new Error('Unable to create WebGL buffer');
  gl.bindBuffer(target, buf);
  gl.bufferData(target, data, gl.STATIC_DRAW);
  return buf;
}

export class FrutigerScene {
  private readonly canvas: HTMLCanvasElement;
  private readonly callbacks: SceneCallbacks;
  private readonly gl: WebGLRenderingContext | WebGL2RenderingContext;
  private readonly gl2: WebGL2RenderingContext | null;
  private readonly useFloatMsaa: boolean;

  private readonly floorProg: ProgramHandle;
  private readonly panesProg: ProgramHandle;
  private readonly textProg: ProgramHandle;
  private readonly bloomProg: ProgramHandle;
  private readonly compositeProg: ProgramHandle;

  private readonly floorPosBuf: WebGLBuffer;
  private readonly floorIdxBuf: WebGLBuffer;
  private readonly panesPosBuf: WebGLBuffer;
  private readonly panesNormBuf: WebGLBuffer;
  private readonly panesColBuf: WebGLBuffer;
  private readonly panesIdxBuf: WebGLBuffer;
  private readonly panesIndexCount: number;

  private readonly quadPosBuf: WebGLBuffer;
  private readonly quadUvBuf: WebGLBuffer;
  private readonly quadIdxBuf: WebGLBuffer;
  private readonly postQuadBuf: WebGLBuffer;

  private sceneMsaaFbo: WebGLFramebuffer | null = null;
  private sceneMsaaColorRb: WebGLRenderbuffer | null = null;
  private sceneFbo: WebGLFramebuffer | null = null;
  private sceneTex: WebGLTexture | null = null;
  private sceneDepthRb: WebGLRenderbuffer | null = null;
  private bloomFboA: WebGLFramebuffer | null = null;
  private bloomTexA: WebGLTexture | null = null;
  private bloomFboB: WebGLFramebuffer | null = null;
  private bloomTexB: WebGLTexture | null = null;
  private bloomW = 2;
  private bloomH = 2;

  private readonly frutigerTex: WebGLTexture;
  private readonly nextTex: WebGLTexture;
  private readonly frutigerCanvas: HTMLCanvasElement;
  private readonly nextCanvas: HTMLCanvasElement;
  private frutigerQuadW = FRUTIGER_TEXT_W;
  private frutigerQuadH = FRUTIGER_TEXT_H;
  private nextQuadW = NEXT_TEXT_W;
  private nextQuadH = NEXT_TEXT_H;

  private readonly projMat = createMat4();
  private readonly viewMat = createMat4();
  private readonly groupMat = createMat4();
  private readonly localMat = createMat4();
  private readonly modelMat = createMat4();
  private readonly floorModelMat = createMat4();
  private readonly normalMat = createMat3();

  private mode: LightMode = 'cursor';
  private parallaxEnabled = true;
  private lightIntensity = DEFAULT_INTENSITY;
  private lightDepth = DEFAULT_LIGHT_DEPTH;
  private targetPalette = 0;
  private currentPalette = 0;
  private targetTheme = 0;
  private currentTheme = 0;

  private pointerX = 0.013;
  private pointerY = 0.14;
  private pointerActive = false;
  private touchStartX = 0;
  private touchStartY = 0;
  private touchStartTime = 0;
  private touchLingerTimer: number | null = null;
  private staticLightX = DEFAULT_LIGHT_X;
  private staticLightY = DEFAULT_LIGHT_Y;
  private lightX = DEFAULT_LIGHT_X;
  private lightY = DEFAULT_LIGHT_Y;
  private lightZ = DEFAULT_LIGHT_DEPTH;
  private targetLightX = DEFAULT_LIGHT_X;
  private targetLightY = DEFAULT_LIGHT_Y;
  private targetLightZ = DEFAULT_LIGHT_DEPTH;

  private tiltX = 0;
  private tiltY = 0;
  private camX = 0;
  private camY = 0;
  private pulseEnergy = 0;
  private elapsed = 0;
  private lastTimestamp = 0;
  private rafId = 0;
  private isHeroVisible = true;
  private disposed = false;
  private resolutionW = 1;
  private resolutionH = 1;

  private intersectionObserver: IntersectionObserver | null = null;

  constructor(canvas: HTMLCanvasElement, callbacks: SceneCallbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks;

    const gl2 = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    }) as WebGL2RenderingContext | null;
    const gl =
      gl2 ||
      (canvas.getContext('webgl', {
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl', {
        antialias: true,
        alpha: false,
      }) as WebGLRenderingContext | null);

    if (!gl) {
      callbacks.onError?.('WebGL unavailable');
      throw new Error('WebGL unavailable');
    }
    this.gl = gl;
    this.gl2 = gl2;
    const extColorFloat = gl2 ? gl2.getExtension('EXT_color_buffer_float') : null;
    const maxSamples = gl2 ? (gl2.getParameter(gl2.MAX_SAMPLES) as number) : 0;
    this.useFloatMsaa = Boolean(gl2 && extColorFloat && maxSamples >= 2);

    this.floorProg = createProgram(
      gl,
      FLOOR_VERTEX_SHADER,
      FLOOR_FRAGMENT_SHADER,
      ['aPosition'],
      ['uProjection', 'uView', 'uModel', 'uLightPos', 'uLightIntensity', 'uPulse', 'uPaletteMode', 'uThemeMode', 'uResolution', 'uLinearHdr']
    );

    this.panesProg = createProgram(
      gl,
      PANES_VERTEX_SHADER,
      PANES_FRAGMENT_SHADER,
      ['aPosition', 'aNormal', 'aColor'],
      [
        'uProjection',
        'uView',
        'uModel',
        'uNormalMatrix',
        'uLightPos',
        'uLightIntensity',
        'uPulse',
        'uTime',
        'uPaletteMode',
        'uThemeMode',
        'uCameraPos',
        'uLinearHdr',
      ]
    );

    this.textProg = createProgram(
      gl,
      TEXT_VERTEX_SHADER,
      TEXT_FRAGMENT_SHADER,
      ['aPosition', 'aUv'],
      [
        'uProjection',
        'uView',
        'uModel',
        'uTextMap',
        'uBaseColor',
        'uGlowColor',
        'uLightPos',
        'uLightIntensity',
        'uPulse',
        'uPaletteMode',
        'uThemeMode',
        'uResolution',
        'uQuadSize',
        'uCameraPos',
        'uIsAccent',
        'uLinearHdr',
      ]
    );

    this.bloomProg = createProgram(
      gl,
      POST_VERTEX_SHADER,
      BLOOM_BLUR_SHADER,
      ['aPosition'],
      ['uInputTex', 'uTexelSize', 'uDirection', 'uDoThreshold', 'uThemeMode', 'uLinearHdr']
    );

    this.compositeProg = createProgram(
      gl,
      POST_VERTEX_SHADER,
      COMPOSITE_AGX_SHADER,
      ['aPosition'],
      ['uSceneTex', 'uBloomTex', 'uPulse', 'uThemeMode', 'uTexelSize', 'uLinearHdr']
    );

    this.postQuadBuf = createBuffer(
      gl,
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1])
    );

    // 1. Studio floor backdrop quad at z = -0.88
    const floorPositions = new Float32Array([
      -22, -14, 0,
       22, -14, 0,
       22,  14, 0,
      -22,  14, 0,
    ]);
    const floorIndices = new Uint16Array([0, 1, 2, 0, 2, 3]);
    this.floorPosBuf = createBuffer(gl, gl.ARRAY_BUFFER, floorPositions);
    this.floorIdxBuf = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, floorIndices);
    mat4FromTRSEulerXYZ(this.floorModelMat, 0, 0, -0.88, 0, 0, 0);

    // 2. Procedural 4-pane geometry
    const panes = createFrutigerPanesGeometry();
    this.panesPosBuf = createBuffer(gl, gl.ARRAY_BUFFER, panes.positions);
    this.panesNormBuf = createBuffer(gl, gl.ARRAY_BUFFER, panes.normals);
    this.panesColBuf = createBuffer(gl, gl.ARRAY_BUFFER, panes.colors);
    this.panesIdxBuf = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, panes.indices);
    this.panesIndexCount = panes.indexCount;

    // 3. Shared unit quad for typography planes
    const quadPos = new Float32Array([
      -0.5, -0.5, 0,
       0.5, -0.5, 0,
       0.5,  0.5, 0,
      -0.5,  0.5, 0,
    ]);
    const quadUv = new Float32Array([
      0, 0,
      1, 0,
      1, 1,
      0, 1,
    ]);
    this.quadPosBuf = createBuffer(gl, gl.ARRAY_BUFFER, quadPos);
    this.quadUvBuf = createBuffer(gl, gl.ARRAY_BUFFER, quadUv);
    this.quadIdxBuf = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, floorIndices);

    // 4. Dual-channel typography textures (power-of-two 1024x512 & 512x256 for mipmapped trilinear anti-aliasing)
    const fInit = renderDualChannelTextCanvas('Frutiger', 240, FRUTIGER_TEXT_W, FRUTIGER_TEXT_H, 1024, 512);
    const nInit = renderDualChannelTextCanvas('next', 180, NEXT_TEXT_W, NEXT_TEXT_H, 512, 256);
    this.frutigerCanvas = fInit.canvas;
    this.frutigerQuadW = fInit.quadW;
    this.frutigerQuadH = fInit.quadH;
    this.nextCanvas = nInit.canvas;
    this.nextQuadW = nInit.quadW;
    this.nextQuadH = nInit.quadH;
    this.frutigerTex = this.createTextureFromCanvas(this.frutigerCanvas);
    this.nextTex = this.createTextureFromCanvas(this.nextCanvas);

    // Re-render text once Fira Sans finishes loading so glyph metrics are exact
    if (document.fonts && document.fonts.load) {
      document.fonts
        .load('400 240px "Fira Sans"')
        .then(() => {
          if (this.disposed) return;
          const fRes = renderDualChannelTextCanvas(
            'Frutiger',
            240,
            FRUTIGER_TEXT_W,
            FRUTIGER_TEXT_H,
            1024,
            512,
            this.frutigerCanvas
          );
          const nRes = renderDualChannelTextCanvas(
            'next',
            180,
            NEXT_TEXT_W,
            NEXT_TEXT_H,
            512,
            256,
            this.nextCanvas
          );
          this.frutigerQuadW = fRes.quadW;
          this.frutigerQuadH = fRes.quadH;
          this.nextQuadW = nRes.quadW;
          this.nextQuadH = nRes.quadH;
          this.updateTexture(this.frutigerTex, this.frutigerCanvas);
          this.updateTexture(this.nextTex, this.nextCanvas);
        })
        .catch(() => {
          // Fallback font already rendered synchronously
        });
    }

    this.handleResize();
    this.bindEvents();
    this.callbacks.onLoaded?.();

    this.lastTimestamp = performance.now();
    this.animate(this.lastTimestamp);
  }

  private createTextureFromCanvas(src: HTMLCanvasElement): WebGLTexture {
    const gl = this.gl;
    const tex = gl.createTexture();
    if (!tex) throw new Error('Unable to create WebGL texture');
    this.updateTexture(tex, src);
    return tex;
  }

  private updateTexture(tex: WebGLTexture, src: HTMLCanvasElement): void {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    document.addEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.addEventListener('touchstart', this.handleTouchStart, { passive: true });
    this.canvas.addEventListener('touchmove', this.handleTouchMove, { passive: false });
    this.canvas.addEventListener('touchend', this.handleTouchEnd, { passive: true });
    this.canvas.addEventListener('touchcancel', this.handleTouchEnd, { passive: true });

    if ('IntersectionObserver' in window) {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          this.isHeroVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      this.intersectionObserver.observe(this.canvas);
    }
  }

  private readonly handleResize = (): void => {
    if (this.disposed) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(this.canvas.clientWidth || window.innerWidth, 1);
    const height = Math.max(this.canvas.clientHeight || window.innerHeight, 1);
    const aspect = width / height;

    let fovDeg = BASE_FOV_DEG;
    if (aspect < 1.25) {
      fovDeg = Math.min(BASE_FOV_DEG * (1.25 / aspect), 46);
    } else if (height < 520) {
      fovDeg = 25.0;
    }
    mat4Perspective(this.projMat, fovDeg * DEG_TO_RAD, aspect, 0.1, 100);

    this.resolutionW = Math.round(width * dpr);
    this.resolutionH = Math.round(height * dpr);
    this.canvas.width = this.resolutionW;
    this.canvas.height = this.resolutionH;
    this.gl.viewport(0, 0, this.resolutionW, this.resolutionH);
    this.allocateFramebuffers();
  };

  private allocateFramebuffers(): void {
    const gl = this.gl;
    const gl2 = this.gl2;
    this.deleteFramebuffers();

    const makeTex = (w: number, h: number): WebGLTexture => {
      const tex = gl.createTexture();
      if (!tex) throw new Error('Unable to create FBO texture');
      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (this.useFloatMsaa && gl2) {
        gl2.texImage2D(gl2.TEXTURE_2D, 0, gl2.RGBA16F, w, h, 0, gl2.RGBA, gl2.HALF_FLOAT, null);
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return tex;
    };

    // Full-res Linear HDR scene FBO (WebGL2 4x MSAA RGBA16F when available, else RGBM WebGL1)
    this.sceneTex = makeTex(this.resolutionW, this.resolutionH);
    this.sceneFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sceneFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.sceneTex, 0);

    if (this.useFloatMsaa && gl2) {
      const samples = Math.min(4, gl2.getParameter(gl2.MAX_SAMPLES) as number);
      this.sceneMsaaColorRb = gl2.createRenderbuffer();
      gl2.bindRenderbuffer(gl2.RENDERBUFFER, this.sceneMsaaColorRb);
      gl2.renderbufferStorageMultisample(gl2.RENDERBUFFER, samples, gl2.RGBA16F, this.resolutionW, this.resolutionH);

      this.sceneDepthRb = gl2.createRenderbuffer();
      gl2.bindRenderbuffer(gl2.RENDERBUFFER, this.sceneDepthRb);
      gl2.renderbufferStorageMultisample(
        gl2.RENDERBUFFER,
        samples,
        gl2.DEPTH_COMPONENT16,
        this.resolutionW,
        this.resolutionH
      );

      this.sceneMsaaFbo = gl2.createFramebuffer();
      gl2.bindFramebuffer(gl2.FRAMEBUFFER, this.sceneMsaaFbo);
      gl2.framebufferRenderbuffer(gl2.FRAMEBUFFER, gl2.COLOR_ATTACHMENT0, gl2.RENDERBUFFER, this.sceneMsaaColorRb);
      gl2.framebufferRenderbuffer(gl2.FRAMEBUFFER, gl2.DEPTH_ATTACHMENT, gl2.RENDERBUFFER, this.sceneDepthRb);
    } else {
      this.sceneDepthRb = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, this.sceneDepthRb);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, this.resolutionW, this.resolutionH);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.sceneDepthRb);
    }

    // Quarter-res ping-pong HDR Bloom FBOs (Blender Glare Bloom Size = 0.20)
    this.bloomW = Math.max(Math.floor(this.resolutionW / 4), 2);
    this.bloomH = Math.max(Math.floor(this.resolutionH / 4), 2);
    this.bloomTexA = makeTex(this.bloomW, this.bloomH);
    this.bloomFboA = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.bloomTexA, 0);

    this.bloomTexB = makeTex(this.bloomW, this.bloomH);
    this.bloomFboB = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboB);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.bloomTexB, 0);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }

  private deleteFramebuffers(): void {
    const gl = this.gl;
    if (this.sceneMsaaFbo) gl.deleteFramebuffer(this.sceneMsaaFbo);
    if (this.sceneMsaaColorRb) gl.deleteRenderbuffer(this.sceneMsaaColorRb);
    if (this.sceneFbo) gl.deleteFramebuffer(this.sceneFbo);
    if (this.sceneTex) gl.deleteTexture(this.sceneTex);
    if (this.sceneDepthRb) gl.deleteRenderbuffer(this.sceneDepthRb);
    if (this.bloomFboA) gl.deleteFramebuffer(this.bloomFboA);
    if (this.bloomTexA) gl.deleteTexture(this.bloomTexA);
    if (this.bloomFboB) gl.deleteFramebuffer(this.bloomFboB);
    if (this.bloomTexB) gl.deleteTexture(this.bloomTexB);
    this.sceneMsaaFbo = null;
    this.sceneMsaaColorRb = null;
    this.sceneFbo = null;
    this.sceneTex = null;
    this.sceneDepthRb = null;
    this.bloomFboA = null;
    this.bloomTexA = null;
    this.bloomFboB = null;
    this.bloomTexB = null;
  }

  private updatePointerFromClient(clientX: number, clientY: number): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);

    this.pointerX = clamp(nx, -1.35, 1.35);
    this.pointerY = clamp(ny, -1.35, 1.35);
    this.pointerActive = true;
  }

  private clearTouchLinger(): void {
    if (this.touchLingerTimer !== null) {
      window.clearTimeout(this.touchLingerTimer);
      this.touchLingerTimer = null;
    }
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    if (e.pointerType === 'touch') return;
    this.clearTouchLinger();
    this.updatePointerFromClient(e.clientX, e.clientY);
  };

  private readonly handlePointerLeave = (): void => {
    this.pointerActive = false;
  };

  private readonly handlePointerDown = (e: PointerEvent): void => {
    if (e.pointerType === 'touch') return;
    if (e.button !== 0) return;
    this.triggerPulse();
  };

  private readonly handleTouchStart = (e: TouchEvent): void => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    this.clearTouchLinger();
    this.touchStartX = t.clientX;
    this.touchStartY = t.clientY;
    this.touchStartTime = performance.now();
    this.updatePointerFromClient(t.clientX, t.clientY);
  };

  private readonly handleTouchMove = (e: TouchEvent): void => {
    if (e.touches.length !== 1) return;
    e.preventDefault();
    const t = e.touches[0];
    this.clearTouchLinger();
    this.updatePointerFromClient(t.clientX, t.clientY);
  };

  private readonly handleTouchEnd = (e: TouchEvent): void => {
    const changed = e.changedTouches[0];
    if (changed) {
      const dt = performance.now() - this.touchStartTime;
      const dist = Math.hypot(changed.clientX - this.touchStartX, changed.clientY - this.touchStartY);
      if (dt < 260 && dist < 14) {
        this.triggerPulse();
      }
    }
    this.clearTouchLinger();
    this.touchLingerTimer = window.setTimeout(() => {
      this.pointerActive = false;
      this.touchLingerTimer = null;
    }, 2600);
  };

  public triggerPulse(): void {
    this.pulseEnergy = 1.0;
  }

  public setMode(mode: LightMode): void {
    this.mode = mode;
  }

  public setStaticLightXY(x: number, y: number): void {
    this.staticLightX = x;
    this.staticLightY = y;
    this.lightX = x;
    this.lightY = y;
    this.targetLightX = x;
    this.targetLightY = y;
  }

  public setIntensity(value: number): void {
    this.lightIntensity = clamp(value, 0.35, 2.2);
  }

  public setLightDepth(z: number): void {
    this.lightDepth = clamp(z, -0.6, 3.6);
  }

  public setParallax(enabled: boolean): void {
    this.parallaxEnabled = enabled;
  }

  public setPalette(palette: PaletteMode): void {
    this.targetPalette = palette === 'luna' ? 1 : 0;
  }

  public setTheme(theme: ThemeMode, immediate = false): void {
    this.targetTheme = theme === 'light' ? 1 : 0;
    if (immediate) {
      this.currentTheme = this.targetTheme;
    }
  }

  public reset(): void {
    this.mode = 'cursor';
    this.parallaxEnabled = true;
    this.lightIntensity = DEFAULT_INTENSITY;
    this.lightDepth = DEFAULT_LIGHT_DEPTH;
    this.staticLightX = DEFAULT_LIGHT_X;
    this.staticLightY = DEFAULT_LIGHT_Y;
    this.targetPalette = 0;
    this.pointerActive = false;
    this.pointerX = 0.013;
    this.pointerY = 0.14;
    this.triggerPulse();
  }

  private readonly animate = (now: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const rawDt = (now - this.lastTimestamp) * 0.001;
    this.lastTimestamp = now;
    if (!this.isHeroVisible) return;

    const dt = clamp(rawDt, 0.001, 0.05);
    this.elapsed += dt;

    if (this.mode === 'cursor') {
      if (this.pointerActive) {
        this.targetLightX = this.pointerX * 3.85;
        this.targetLightY = this.pointerY * 2.35 + 0.15;
        this.targetLightZ = this.lightDepth;
      } else {
        this.targetLightX = DEFAULT_LIGHT_X + Math.sin(this.elapsed * 0.5) * 0.14;
        this.targetLightY = DEFAULT_LIGHT_Y + Math.cos(this.elapsed * 0.4) * 0.10;
        this.targetLightZ = this.lightDepth;
      }
    } else if (this.mode === 'orbit') {
      const a = this.elapsed * 0.85;
      this.targetLightX = Math.cos(a) * 2.65;
      this.targetLightY = Math.sin(a * 0.8) * 1.55 + 0.2;
      this.targetLightZ = this.lightDepth + Math.sin(a * 0.5) * 0.5;
    } else {
      this.targetLightX = this.staticLightX;
      this.targetLightY = this.staticLightY;
      this.targetLightZ = this.lightDepth;
    }

    const lightAlpha = 1 - Math.exp(-dt * 8.5);
    this.lightX = lerp(this.lightX, this.targetLightX, lightAlpha);
    this.lightY = lerp(this.lightY, this.targetLightY, lightAlpha);
    this.lightZ = lerp(this.lightZ, this.targetLightZ, lightAlpha);

    const tiltTargetX =
      this.parallaxEnabled && this.mode === 'cursor'
        ? this.pointerActive
          ? this.pointerX
          : Math.sin(this.elapsed * 0.45) * 0.08
        : 0;
    const tiltTargetY =
      this.parallaxEnabled && this.mode === 'cursor'
        ? this.pointerActive
          ? this.pointerY
          : Math.cos(this.elapsed * 0.35) * 0.06
        : 0;
    const tiltAlpha = 1 - Math.exp(-dt * 5.2);
    this.tiltX = lerp(this.tiltX, tiltTargetX, tiltAlpha);
    this.tiltY = lerp(this.tiltY, tiltTargetY, tiltAlpha);

    this.camX = this.tiltX * 0.28;
    this.camY = this.tiltY * 0.18;
    mat4LookAt(this.viewMat, this.camX, this.camY, CAMERA_Z, 0, 0, 0);

    this.pulseEnergy *= Math.exp(-dt * 3.4);
    if (this.pulseEnergy < 0.001) this.pulseEnergy = 0;
    this.currentPalette = lerp(this.currentPalette, this.targetPalette, 1 - Math.exp(-dt * 6.0));
    this.currentTheme = lerp(this.currentTheme, this.targetTheme, 1 - Math.exp(-dt * 6.0));

    this.render();
  };

  private bindAttr(loc: number, buf: WebGLBuffer, size: number): void {
    if (loc < 0) return;
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  }

  private render(): void {
    const gl = this.gl;
    const gl2 = this.gl2;
    const linearHdrFlag = this.useFloatMsaa ? 1.0 : 0.0;

    // Pass 1: Render scene into Linear HDR framebuffer (4x MSAA RGBA16F when supported, else RGBM)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.useFloatMsaa ? this.sceneMsaaFbo : this.sceneFbo);
    gl.viewport(0, 0, this.resolutionW, this.resolutionH);
    gl.clearColor(0.0, 0.0, 0.0, this.useFloatMsaa ? 1.0 : 1.0 / 255.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // Draw 1: Studio dark floor with ray-projected colored caustics
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);

    gl.useProgram(this.floorProg.program);
    this.bindAttr(this.floorProg.attrs.aPosition, this.floorPosBuf, 3);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.floorIdxBuf);
    gl.uniformMatrix4fv(this.floorProg.uniforms.uProjection, false, this.projMat);
    gl.uniformMatrix4fv(this.floorProg.uniforms.uView, false, this.viewMat);
    gl.uniformMatrix4fv(this.floorProg.uniforms.uModel, false, this.floorModelMat);
    gl.uniform3f(this.floorProg.uniforms.uLightPos, this.lightX, this.lightY, this.lightZ);
    gl.uniform1f(this.floorProg.uniforms.uLightIntensity, this.lightIntensity);
    gl.uniform1f(this.floorProg.uniforms.uPulse, this.pulseEnergy);
    gl.uniform1f(this.floorProg.uniforms.uPaletteMode, this.currentPalette);
    gl.uniform1f(this.floorProg.uniforms.uThemeMode, this.currentTheme);
    gl.uniform2f(this.floorProg.uniforms.uResolution, this.resolutionW, this.resolutionH);
    gl.uniform1f(this.floorProg.uniforms.uLinearHdr, linearHdrFlag);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);

    // Compose shared logo group tilt transform
    mat4FromTRSEulerXYZ(this.groupMat, 0, 0, 0, -this.tiltY * 0.075, this.tiltX * 0.105, 0);

    // Draw 2: Procedural 4-pane 3D beveled stained glass
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    mat4FromTRSEulerXYZ(
      this.localMat,
      PANES_POSITION[0],
      PANES_POSITION[1],
      PANES_POSITION[2],
      PANES_ROTATION[0],
      PANES_ROTATION[1],
      PANES_ROTATION[2]
    );
    mat4Multiply(this.modelMat, this.groupMat, this.localMat);
    mat3NormalFromMat4(this.normalMat, this.modelMat);

    gl.useProgram(this.panesProg.program);
    this.bindAttr(this.panesProg.attrs.aPosition, this.panesPosBuf, 3);
    this.bindAttr(this.panesProg.attrs.aNormal, this.panesNormBuf, 3);
    this.bindAttr(this.panesProg.attrs.aColor, this.panesColBuf, 3);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.panesIdxBuf);
    gl.uniformMatrix4fv(this.panesProg.uniforms.uProjection, false, this.projMat);
    gl.uniformMatrix4fv(this.panesProg.uniforms.uView, false, this.viewMat);
    gl.uniformMatrix4fv(this.panesProg.uniforms.uModel, false, this.modelMat);
    gl.uniformMatrix3fv(this.panesProg.uniforms.uNormalMatrix, false, this.normalMat);
    gl.uniform3f(this.panesProg.uniforms.uLightPos, this.lightX, this.lightY, this.lightZ);
    gl.uniform1f(this.panesProg.uniforms.uLightIntensity, this.lightIntensity);
    gl.uniform1f(this.panesProg.uniforms.uPulse, this.pulseEnergy);
    gl.uniform1f(this.panesProg.uniforms.uTime, this.elapsed);
    gl.uniform1f(this.panesProg.uniforms.uPaletteMode, this.currentPalette);
    gl.uniform1f(this.panesProg.uniforms.uThemeMode, this.currentTheme);
    gl.uniform3f(this.panesProg.uniforms.uCameraPos, this.camX, this.camY, CAMERA_Z);
    gl.uniform1f(this.panesProg.uniforms.uLinearHdr, linearHdrFlag);
    gl.drawElements(gl.TRIANGLES, this.panesIndexCount, gl.UNSIGNED_SHORT, 0);

    // Draw 3 & 4: 3D Solidify frosted glass typography ("Frutiger" and "next") composited cleanly in Linear HDR
    gl.depthMask(false);
    gl.disable(gl.BLEND);

    gl.useProgram(this.textProg.program);
    this.bindAttr(this.textProg.attrs.aPosition, this.quadPosBuf, 3);
    this.bindAttr(this.textProg.attrs.aUv, this.quadUvBuf, 2);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.quadIdxBuf);
    gl.uniformMatrix4fv(this.textProg.uniforms.uProjection, false, this.projMat);
    gl.uniformMatrix4fv(this.textProg.uniforms.uView, false, this.viewMat);
    gl.uniform3f(this.textProg.uniforms.uLightPos, this.lightX, this.lightY, this.lightZ);
    gl.uniform1f(this.textProg.uniforms.uLightIntensity, this.lightIntensity);
    gl.uniform1f(this.textProg.uniforms.uPulse, this.pulseEnergy);
    gl.uniform1f(this.textProg.uniforms.uPaletteMode, this.currentPalette);
    gl.uniform1f(this.textProg.uniforms.uThemeMode, this.currentTheme);
    gl.uniform2f(this.textProg.uniforms.uResolution, this.resolutionW, this.resolutionH);
    gl.uniform3f(this.textProg.uniforms.uCameraPos, this.camX, this.camY, CAMERA_Z);
    gl.uniform1f(this.textProg.uniforms.uLinearHdr, linearHdrFlag);
    gl.uniform1i(this.textProg.uniforms.uTextMap, 0);

    // "Frutiger"
    mat4FromTRSEulerXYZ(
      this.localMat,
      -0.42825,
      -1.2505,
      0.068,
      0,
      0,
      0,
      this.frutigerQuadW,
      this.frutigerQuadH,
      1
    );
    mat4Multiply(this.modelMat, this.groupMat, this.localMat);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.frutigerTex);
    gl.uniformMatrix4fv(this.textProg.uniforms.uModel, false, this.modelMat);
    gl.uniform3f(this.textProg.uniforms.uBaseColor, 0.96, 0.98, 1.0);
    gl.uniform3f(this.textProg.uniforms.uGlowColor, 0.78, 0.82, 0.86);
    gl.uniform2f(this.textProg.uniforms.uQuadSize, this.frutigerQuadW, this.frutigerQuadH);
    gl.uniform1f(this.textProg.uniforms.uIsAccent, 0.0);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);

    // "next" superscript
    mat4FromTRSEulerXYZ(
      this.localMat,
      0.9290,
      -1.0898,
      0.068,
      0,
      0,
      0,
      this.nextQuadW,
      this.nextQuadH,
      1
    );
    mat4Multiply(this.modelMat, this.groupMat, this.localMat);
    gl.bindTexture(gl.TEXTURE_2D, this.nextTex);
    gl.uniformMatrix4fv(this.textProg.uniforms.uModel, false, this.modelMat);
    gl.uniform3f(this.textProg.uniforms.uBaseColor, 0.0467, 1.0, 0.0395);
    gl.uniform3f(this.textProg.uniforms.uGlowColor, 0.036, 1.5169, 0.05);
    gl.uniform2f(this.textProg.uniforms.uQuadSize, this.nextQuadW, this.nextQuadH);
    gl.uniform1f(this.textProg.uniforms.uIsAccent, 1.0);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);

    // Resolve MSAA linear HDR scene to single-sample float texture for Bloom + AgX composite
    if (this.useFloatMsaa && gl2) {
      gl2.bindFramebuffer(gl2.READ_FRAMEBUFFER, this.sceneMsaaFbo);
      gl2.bindFramebuffer(gl2.DRAW_FRAMEBUFFER, this.sceneFbo);
      gl2.blitFramebuffer(
        0,
        0,
        this.resolutionW,
        this.resolutionH,
        0,
        0,
        this.resolutionW,
        this.resolutionH,
        gl2.COLOR_BUFFER_BIT,
        gl2.NEAREST
      );
    }

    // Pass 2 & 3: Quarter-res Blender Glare Bloom (Threshold = 1.0 -> separable wide Gaussian blur)
    gl.disable(gl.DEPTH_TEST);
    gl.disableVertexAttribArray(1);
    gl.disableVertexAttribArray(2);
    gl.useProgram(this.bloomProg.program);
    this.bindAttr(this.bloomProg.attrs.aPosition, this.postQuadBuf, 2);
    gl.viewport(0, 0, this.bloomW, this.bloomH);
    gl.uniform1f(this.bloomProg.uniforms.uThemeMode, this.currentTheme);
    gl.uniform1f(this.bloomProg.uniforms.uLinearHdr, linearHdrFlag);

    // 2a: Threshold + Horizontal blur (sceneTex -> bloomFboA)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
    gl.uniform1i(this.bloomProg.uniforms.uInputTex, 0);
    gl.uniform2f(this.bloomProg.uniforms.uTexelSize, 1.0 / this.resolutionW, 1.0 / this.resolutionH);
    gl.uniform2f(this.bloomProg.uniforms.uDirection, 2.2, 0.0);
    gl.uniform1f(this.bloomProg.uniforms.uDoThreshold, 1.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // 2b: Vertical blur (bloomTexA -> bloomFboB)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboB);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexA);
    gl.uniform2f(this.bloomProg.uniforms.uTexelSize, 1.0 / this.bloomW, 1.0 / this.bloomH);
    gl.uniform2f(this.bloomProg.uniforms.uDirection, 0.0, 1.4);
    gl.uniform1f(this.bloomProg.uniforms.uDoThreshold, 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // 2c: Wide silky pass H (bloomTexB -> bloomFboA)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexB);
    gl.uniform2f(this.bloomProg.uniforms.uDirection, 2.0, 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // 2d: Wide silky pass V (bloomTexA -> bloomFboB)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboB);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexA);
    gl.uniform2f(this.bloomProg.uniforms.uDirection, 0.0, 2.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // Pass 4: Composite Linear HDR + Glare Bloom -> Blender AgX View Transform + Post-AgX Optical FXAA
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.resolutionW, this.resolutionH);
    gl.useProgram(this.compositeProg.program);
    this.bindAttr(this.compositeProg.attrs.aPosition, this.postQuadBuf, 2);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
    gl.uniform1i(this.compositeProg.uniforms.uSceneTex, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.bloomTexB);
    gl.uniform1i(this.compositeProg.uniforms.uBloomTex, 1);
    gl.uniform1f(this.compositeProg.uniforms.uPulse, this.pulseEnergy);
    gl.uniform1f(this.compositeProg.uniforms.uThemeMode, this.currentTheme);
    gl.uniform2f(this.compositeProg.uniforms.uTexelSize, 1.0 / this.resolutionW, 1.0 / this.resolutionH);
    gl.uniform1f(this.compositeProg.uniforms.uLinearHdr, linearHdrFlag);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    gl.depthMask(true);
    mat4Identity(this.modelMat);
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.clearTouchLinger();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    document.removeEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.removeEventListener('touchstart', this.handleTouchStart);
    this.canvas.removeEventListener('touchmove', this.handleTouchMove);
    this.canvas.removeEventListener('touchend', this.handleTouchEnd);
    this.canvas.removeEventListener('touchcancel', this.handleTouchEnd);
    this.intersectionObserver?.disconnect();

    const gl = this.gl;
    this.deleteFramebuffers();
    gl.deleteBuffer(this.floorPosBuf);
    gl.deleteBuffer(this.floorIdxBuf);
    gl.deleteBuffer(this.panesPosBuf);
    gl.deleteBuffer(this.panesNormBuf);
    gl.deleteBuffer(this.panesColBuf);
    gl.deleteBuffer(this.panesIdxBuf);
    gl.deleteBuffer(this.quadPosBuf);
    gl.deleteBuffer(this.quadUvBuf);
    gl.deleteBuffer(this.quadIdxBuf);
    gl.deleteBuffer(this.postQuadBuf);
    gl.deleteTexture(this.frutigerTex);
    gl.deleteTexture(this.nextTex);
    gl.deleteProgram(this.floorProg.program);
    gl.deleteProgram(this.panesProg.program);
    gl.deleteProgram(this.textProg.program);
    gl.deleteProgram(this.bloomProg.program);
    gl.deleteProgram(this.compositeProg.program);
  }
}
