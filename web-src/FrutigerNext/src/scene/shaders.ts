const AGX_AND_FLOOR_GLSL = /* glsl */ `
const float RGBM_RANGE = 8.0;

vec4 encodeRGBM(vec3 rgb) {
  rgb = clamp(rgb, 0.0, RGBM_RANGE);
  float maxC = max(max(rgb.r, rgb.g), max(rgb.b, 1e-5));
  float m = clamp(maxC / RGBM_RANGE, 1.0 / 255.0, 1.0);
  m = ceil(m * 255.0) / 255.0;
  return vec4(clamp(rgb / (m * RGBM_RANGE), 0.0, 1.0), m);
}

vec3 decodeRGBM(vec4 rgbm) {
  return rgbm.rgb * (rgbm.a * RGBM_RANGE);
}

vec4 packHdr(vec3 rgb, float linearHdr) {
  return linearHdr > 0.5 ? vec4(max(rgb, vec3(0.0)), 1.0) : encodeRGBM(rgb);
}

vec3 unpackHdr(vec4 texel, float linearHdr) {
  return linearHdr > 0.5 ? max(texel.rgb, vec3(0.0)) : decodeRGBM(texel);
}

const mat3 AGX_INSET = mat3(
  0.842479062253094,  0.0423282422610123, 0.0423756549057051,
  0.0784335999999992, 0.878468636469772,  0.0784336,
  0.0792237451477643, 0.0791661274605434, 0.879142973793104
);

const mat3 AGX_OUTSET = mat3(
   1.19687900512017,  -0.0528968517574562, -0.0529716355144438,
  -0.0980208811401368, 1.15190312990417,   -0.0980434501171241,
  -0.0990297440797205,-0.0989611768448433,  1.15107367264116
);

vec3 agxDefaultContrastApprox(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2
       - 40.14 * x4 * x
       + 31.96 * x4
       - 6.868 * x2 * x
       + 0.4298 * x2
       + 0.1191 * x
       - 0.00232;
}

// Blender 4+/5 AgX (Default Contrast) -> returns display-ready sRGB [0..1]
vec3 agxToneMap(vec3 val) {
  const float minEv = -12.47393;
  const float maxEv = 4.026069;
  val = max(val, vec3(1e-6));
  val = AGX_INSET * val;
  val = log2(max(val, vec3(1e-10)));
  val = (val - minEv) / (maxEv - minEv);
  val = clamp(val, 0.0, 1.0);
  val = agxDefaultContrastApprox(val);
  val = AGX_OUTSET * val;
  return clamp(val, 0.0, 1.0);
}

// Analytical studio floor (used by Floor, Text backdrop composite, AND Frosted Glass refraction)
vec3 evalStudioFloorLinear(vec2 p, vec3 lightPos, float intensity, float pulse, float paletteMode, float themeMode) {
  vec2 lightDelta = lightPos.xy - vec2(0.0134, 0.3171);
  float lightMove = smoothstep(0.04, 0.85, length(lightDelta));
  float power = intensity * (1.0 + pulse * 0.55);

  // 1. Calibrated Default Pose Floor (Dark + Light)
  vec3 ambientDark = vec3(0.0056, 0.0059, 0.0062);
  vec3 ambientLight = vec3(0.012, 0.0125, 0.0122);

  vec2 origin = mix(lightPos.xy, vec2(0.0134, 0.3171), 0.38);
  vec2 qRaw = p - origin;
  float ang = 0.09;
  float ca = cos(ang);
  float sa = sin(ang);
  vec2 q = vec2(ca * qRaw.x - sa * qRaw.y, sa * qRaw.x + ca * qRaw.y);

  float wLeft  = smoothstep(1.15, -1.15, q.x);
  float wRight = 1.0 - wLeft;
  float wUp    = smoothstep(-1.15, 1.15, q.y);
  float wDown  = 1.0 - wUp;

  vec3 colTL = mix(vec3(0.41, 0.33, 1.28), vec3(1.05, 0.32, 0.10), paletteMode);
  vec3 colTR = vec3(0.20, 0.62, 0.14);
  vec3 colBL = vec3(0.26, 0.44, 0.86);
  vec3 colBR = vec3(0.45, 0.60, 0.22);

  vec3 quadTint = colTL * (wLeft * wUp)
                + colTR * (wRight * wUp)
                + colBL * (wLeft * wDown)
                + colBR * (wRight * wDown);

  float crossGap = exp(-min(abs(q.x), abs(q.y)) * 1.9);
  vec3 neutralTint = vec3(0.84, 0.89, 0.78);
  vec3 mixedTint = mix(quadTint, neutralTint, crossGap * 0.44);

  vec2 dVec = p - lightPos.xy;
  float r2 = dot(dVec, dVec);
  float spread = 0.65 + max(lightPos.z, 0.0) * 0.35;
  float falloff = 1.0 / (0.44 * spread + r2 * 0.32);

  float wideNeutral = 1.0 / (0.96 + r2 * 0.48);
  vec2 dSub = p - mix(vec2(-0.02, -1.14), lightPos.xy, 0.20);
  float underTextPool = exp(-dot(dSub, dSub) / 1.32);
  float centerCore = exp(-r2 * 1.98) * 0.44;

  vec2 pUL = p - (vec2(-0.48, 0.86) + (vec2(0.0134, 0.3171) - lightPos.xy) * 0.28);
  vec2 pUR = p - (vec2( 0.88, 0.80) + (vec2(0.0134, 0.3171) - lightPos.xy) * 0.28);
  float bloomUL = exp(-dot(pUL, pUL) / 2.20);
  float bloomUR = exp(-dot(pUR, pUR) / 1.55);

  vec3 darkRest = ambientDark
                + mixedTint * falloff * 0.044 * power
                + vec3(0.56, 0.60, 0.54) * wideNeutral * 0.036 * power
                + vec3(0.54, 0.62, 0.52) * underTextPool * 0.098 * power
                + neutralTint * centerCore * power
                + colTL * bloomUL * 0.165 * power
                + colTR * bloomUR * 0.034 * power;

  float dNext = length(p - vec2(0.93, -1.09));
  darkRest += vec3(0.12, 0.62, 0.10) * exp(-(dNext * dNext) / 0.40) * (0.016 + 0.028 * pulse);

  // Calibrated Light Mode rest floor (exact isotropic 3D Lambertian point-light falloff matching frutigernext_light.png)
  float rCenter2 = dot(p - vec2(0.0134, 0.30), p - vec2(0.0134, 0.30));
  float lightWhitePool = pow(1.35 + rCenter2, -1.5);
  vec3 lightPastelUL = mix(vec3(0.45, 0.42, 0.85), vec3(0.85, 0.45, 0.35), paletteMode);
  vec3 lightRest = ambientLight
                 + vec3(16.25, 16.55, 16.45) * lightWhitePool * power
                 + mixedTint * falloff * 0.045 * power
                 + lightPastelUL * bloomUL * 0.24 * power
                 + vec3(0.32, 0.56, 0.28) * bloomUR * 0.11 * power;

  vec3 restFloor = mix(darkRest, lightRest, themeMode);

  // 2. Dynamic Blender "Transparent BSDF > 1.0" Shadow-Ray Floor Projection when light moves
  vec3 neutralBase = mix(ambientDark, vec3(0.085, 0.088, 0.090), themeMode);
  float spotFalloff = 1.0 / (0.26 + r2 * mix(1.35, 0.78, themeMode));
  float floorFade = 1.0 / (1.0 + r2 * 0.48);
  vec3 neutralSpotCol = mix(vec3(0.42, 0.425, 0.435), vec3(1.15, 1.18, 1.18), themeMode);
  vec3 dynamicFloor = neutralBase
                    + neutralSpotCol * spotFalloff * mix(0.36, 0.74, themeMode) * power
                    + neutralSpotCol * (1.0 / (1.45 + r2 * 0.55)) * mix(0.010, 0.22, themeMode) * power;

  // 3D Shadow Ray from floor point Pf to light Pl through tilted 4-pane Plane (soft Cycles penumbra, zero hard box edges)
  vec3 Pf = vec3(p.x, p.y, -0.28);
  vec3 Pl = vec3(lightPos.x, lightPos.y, max(lightPos.z, 0.24));
  vec3 planeC = vec3(0.0134, 0.3171, 0.0913);
  vec3 planeN = vec3(-0.28914, 0.34696, 0.89220);
  vec3 planeU = vec3(0.95582, 0.05302, 0.28914);
  vec3 planeV = vec3(0.05302, 0.93638, -0.34696);
  float rayDenom = dot(Pl - Pf, planeN);
  float tPlane = dot(planeC - Pf, planeN) / max(rayDenom, 0.02);
  float validHit = smoothstep(0.02, 0.25, rayDenom) * smoothstep(0.04, 0.22, tPlane) * smoothstep(0.98, 0.68, tPlane);
  float tSafe = clamp(tPlane, 0.02, 0.98);
  vec3 hitLocal = (Pf + tSafe * (Pl - Pf)) - planeC;
  float uHit = dot(hitLocal, planeU);
  float vHit = dot(hitLocal, planeV);
  float planeGauss = validHit * exp(-(uHit * uHit + vHit * vHit) / (0.95 + 1.35 * tSafe)) * floorFade;

  float pwL = smoothstep(0.55, -0.55, uHit);
  float pwU = smoothstep(-0.55, 0.55, vHit);
  vec3 paneShadowTint = colTL * (pwL * pwU)
                      + colTR * ((1.0 - pwL) * pwU)
                      + colBL * (pwL * (1.0 - pwU))
                      + colBR * ((1.0 - pwL) * (1.0 - pwU));
  dynamicFloor += paneShadowTint * planeGauss * mix(0.22, 0.09, themeMode) * power;

  // Shadow-Ray Cone through "next" (WindowF2 Transparent BSDF = 0.036, 1.5169, 0.05) -> localized emerald floor glow
  vec2 nextC = vec2(0.93, -1.09);
  vec2 toNext = nextC - lightPos.xy;
  float dLN = length(toNext);
  vec2 dirN = toNext / max(dLN, 1e-4);
  vec2 fanCenterN = nextC + dirN * clamp(0.62 / max(dLN, 0.45), 0.22, 0.88);
  vec2 dFanN = p - fanCenterN;
  float nextBeamDist = length(dFanN);
  float nextAntiShadow = exp(-(nextBeamDist * nextBeamDist) / (0.48 + 0.30 * dLN))
                       * (1.0 / (0.25 + 1.25 * dLN * dLN))
                       * smoothstep(0.25 * dLN, 0.95 * dLN, dot(p - lightPos.xy, dirN));
  dynamicFloor += vec3(0.05, 1.38, 0.06) * nextAntiShadow * 0.16 * power * mix(1.0, 0.48, themeMode);

  // Shadow-Ray Cone through "Frutiger" (WindowF Transparent BSDF = 1.5169) -> localized white anti-shadow glow
  vec2 frutC = vec2(-0.43, -1.25);
  vec2 toFrut = frutC - lightPos.xy;
  float dLF = length(toFrut);
  vec2 dirF = toFrut / max(dLF, 1e-4);
  vec2 fanCenterF = frutC + dirF * clamp(0.55 / max(dLF, 0.45), 0.20, 0.85);
  vec2 dFanF = p - fanCenterF;
  float frutAntiShadow = exp(-dot(dFanF, dFanF) / (0.55 + 0.35 * dLF))
                       * (1.0 / (0.35 + 1.15 * dLF * dLF))
                       * smoothstep(0.25 * dLF, 0.95 * dLF, dot(p - lightPos.xy, dirF));
  dynamicFloor += vec3(0.24, 0.25, 0.26) * frutAntiShadow * 0.12 * power * mix(1.0, 0.42, themeMode);

  return mix(restFloor, dynamicFloor, lightMove);
}

vec3 evalStudioFloorWithVig(vec2 worldXY, vec2 fragCoordXY, vec2 resolution, vec3 lightPos, float intensity, float pulse, float paletteMode, float themeMode) {
  vec3 linearOut = evalStudioFloorLinear(worldXY, lightPos, intensity, pulse, paletteMode, themeMode);
  vec2 uvNorm = (fragCoordXY / max(resolution, vec2(1.0))) * 2.0 - 1.0;
  float vigDark = 1.0 - smoothstep(0.36, 1.16, length(uvNorm * vec2(0.86, 0.92)));
  float vig = mix(vigDark, 1.0, themeMode);
  vec3 cornerCol = vec3(0.0058, 0.0061, 0.0064);
  return mix(cornerCol, linearOut, vig);
}

const float PI = 3.14159265359;

float distributionGGX(vec3 N, vec3 H, float roughness) {
  float a = roughness * roughness;
  float a2 = a * a;
  float NdotH = max(dot(N, H), 0.0);
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(PI * denom * denom, 0.0001);
}

float geometrySchlickGGX(float NdotV, float roughness) {
  float r = roughness + 1.0;
  float k = (r * r) / 8.0;
  return NdotV / max(NdotV * (1.0 - k) + k, 0.0001);
}
`;

export const PANES_VERTEX_SHADER = /* glsl */ `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;
uniform mat3 uNormalMatrix;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vFlatWorldNormal;
varying vec3 vLocalNormal;
varying vec3 vLocalPos;
varying vec3 vColor;

void main() {
  vColor = aColor;
  vLocalPos = aPosition;
  vLocalNormal = normalize(aNormal);
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(uNormalMatrix * aNormal);
  vFlatWorldNormal = normalize(uNormalMatrix * vec3(0.0, 0.0, 1.0));
  gl_Position = uProjection * uView * worldPos;
}
`;

export const PANES_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform vec3 uLightPos;
uniform float uLightIntensity;
uniform float uPulse;
uniform float uTime;
uniform float uPaletteMode;
uniform float uThemeMode;
uniform vec3 uCameraPos;
uniform float uLinearHdr;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vFlatWorldNormal;
varying vec3 vLocalNormal;
varying vec3 vLocalPos;
varying vec3 vColor;

${AGX_AND_FLOOR_GLSL}

vec3 remapPalette(vec3 baseCol, float mode) {
  float isViolet = smoothstep(0.45, 0.75, baseCol.b) * (1.0 - smoothstep(0.12, 0.28, baseCol.g));
  vec3 lunaRedOrange = vec3(0.80, 0.16, 0.04);
  return mix(baseCol, lunaRedOrange, mode * isViolet);
}

vec2 floorHitXY(vec3 worldPos, vec3 viewDir, vec3 norm, float ior) {
  vec3 rDir = refract(-viewDir, norm, 1.0 / ior);
  float tFloor = (-0.88 - worldPos.z) / min(rDir.z, -0.22);
  return worldPos.xy + rDir.xy * clamp(tFloor, 0.0, 3.2);
}

void main() {
  vec3 Ngeom = normalize(vWorldNormal);
  vec3 Nlocal = normalize(vLocalNormal);
  if (!gl_FrontFacing) {
    Ngeom = -Ngeom;
    Nlocal = -Nlocal;
  }
  vec3 V = normalize(uCameraPos - vWorldPos);

  // Local-space bevel anatomy (continuous across front face, bevel, and extruded side wall)
  float bevelFactor = clamp(1.0 - abs(Nlocal.z), 0.0, 1.0);
  float isBevel = smoothstep(0.02, 0.42, bevelFactor);
  float outerRim = smoothstep(0.04, 0.48, bevelFactor) * (1.0 - smoothstep(0.84, 0.99, bevelFactor) * 0.20);
  float isWall = smoothstep(0.74, 0.94, bevelFactor);
  float smoothDepth = 0.78 + 0.22 * smoothstep(-0.070, 0.068, vLocalPos.z);

  // Invert exact Blender GeometryNodes wave deformation to measure slab edge distance (u,v)
  float x1 = vLocalPos.x / 1.1;
  float uWave = x1 - 0.26 * vLocalPos.y;
  uWave = x1 - 0.26 * (vLocalPos.y - 0.18 * sin(-2.94 * uWave));
  uWave = x1 - 0.26 * (vLocalPos.y - 0.18 * sin(-2.94 * uWave));
  uWave = x1 - 0.26 * (vLocalPos.y - 0.18 * sin(-2.94 * uWave));
  float vWave = vLocalPos.y - 0.18 * sin(-2.94 * uWave);

  float isDiag = step(0.0, -uWave * vWave); // 1.0 for TL & BR, 0.0 for TR & BL
  float uMin = mix(0.042, 0.064, isDiag);
  float uMax = mix(0.998, 1.021, isDiag);
  float vMin = 0.062;
  float vMax = 1.009;

  float dInnerU = max(abs(uWave) - uMin, 0.0);
  float dOuterU = max(uMax - abs(uWave), 0.0);
  float dInnerV = max(abs(vWave) - vMin, 0.0);
  float dOuterV = max(vMax - abs(vWave), 0.0);
  float dOuter = min(dOuterU, dOuterV);
  float dInner = min(dInnerU, dInnerV);

  vec3 rawCol = remapPalette(vColor, uPaletteMode);
  float isViolet  = smoothstep(0.45, 0.75, rawCol.b) * (1.0 - smoothstep(0.12, 0.28, rawCol.g)) * (1.0 - uPaletteMode);
  float isEmerald = smoothstep(0.25, 0.40, rawCol.g) * (1.0 - smoothstep(0.10, 0.25, rawCol.r));
  float isIceBlue = smoothstep(0.55, 0.72, rawCol.b) * smoothstep(0.20, 0.32, rawCol.g);
  float warmLime  = smoothstep(0.28, 0.40, rawCol.r) * (1.0 - smoothstep(0.08, 0.25, rawCol.b));

  // Physically asymmetric Cycles perimeter: separate away-tilted top/left edges vs camera-facing bottom/right walls
  float dTopOuter = (vWave > 0.0) ? max(vMax - vWave, 0.0) : 1.0;
  float dLeftOuter = (uWave < 0.0) ? max(uMax + uWave, 0.0) : 1.0;
  float awayEdgeDist = min(dTopOuter, dLeftOuter);
  float topLeftWidth = mix(0.092, 0.116, clamp(isViolet + isIceBlue, 0.0, 1.0));
  float topLeftPow = mix(1.30, 1.15, clamp(isViolet + isIceBlue, 0.0, 1.0));
  float topLeftBias = pow(smoothstep(topLeftWidth, 0.0, awayEdgeDist), topLeftPow) * smoothstep(-0.04, 0.055, vLocalPos.z);

  float dBotOuter = (vWave < 0.0) ? max(vMax + vWave, 0.0) : 1.0;
  float dRightOuter = (uWave > 0.0) ? max(uMax - uWave, 0.0) : 1.0;
  float camOuterEdge = smoothstep(0.095, 0.015, min(dBotOuter, dRightOuter));
  float monoWallRise = smoothstep(0.08, 0.72, bevelFactor) * (0.76 + 0.34 * smoothstep(0.068, -0.055, vLocalPos.z)) * camOuterEdge;

  float outerBias = max(topLeftBias, monoWallRise * 0.85);
  float cornerBoost = smoothstep(0.14, 0.0, dOuterU) * smoothstep(0.14, 0.0, dOuterV) * smoothDepth;

  // Analytically smooth low-poly planar triangles on the glass face (zero Int8 faceting, zero value-noise grain)
  float flatFaceWeight = smoothstep(0.016, 0.072, min(dOuter, dInner)) * smoothstep(0.046, 0.068, vLocalPos.z);
  vec3 N = normalize(mix(Ngeom, vFlatWorldNormal, flatFaceWeight * 0.94));

  // Calibrated Cycles glass tint per quadrant
  vec3 glassTint = rawCol;
  glassTint = mix(glassTint, vec3(0.095, 0.022, 1.12), isViolet * 0.94);
  glassTint = mix(glassTint, vec3(0.016, 0.42, 0.004), isEmerald * 0.98);
  glassTint = mix(glassTint, vec3(0.12, 0.37, 0.94), isIceBlue * 0.90);
  glassTint += vec3(0.58, 0.58, 0.004) * warmLime;
  glassTint = clamp(glassTint, 0.0, 1.75);

  vec3 lightVec = uLightPos - vWorldPos;
  float dist = length(lightVec);
  vec3 L = lightVec / max(dist, 0.0001);
  vec3 H = normalize(V + L);

  // 1. Chromatic Snell's Law backdrop refraction (IOR 1.41 / 1.50 / 1.59 -> RGB edge dispersion)
  float dispWeight = clamp(isBevel + outerBias * 0.75, 0.0, 1.0);
  vec2 hitG = floorHitXY(vWorldPos, V, N, 1.50);
  vec2 hitR = mix(hitG, floorHitXY(vWorldPos, V, N, 1.41), dispWeight * 0.95);
  vec2 hitB = mix(hitG, floorHitXY(vWorldPos, V, N, 1.59), dispWeight * 0.95);

  float blurR = mix(0.24, 0.09, clamp(outerRim + outerBias * 0.5, 0.0, 1.0));
  vec3 floorCenter = vec3(
    evalStudioFloorLinear(hitR, uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode).r,
    evalStudioFloorLinear(hitG, uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode).g,
    evalStudioFloorLinear(hitB, uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode).b
  );
  vec3 floorBlur = (
    evalStudioFloorLinear(hitG + vec2( blurR,  blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode) +
    evalStudioFloorLinear(hitG + vec2(-blurR,  blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode) +
    evalStudioFloorLinear(hitG + vec2( blurR, -blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode) +
    evalStudioFloorLinear(hitG + vec2(-blurR, -blurR), uLightPos, uLightIntensity, uPulse, uPaletteMode, uThemeMode)
  ) * 0.25;
  vec3 refractedFloor = floorCenter * 0.40 + floorBlur * 0.60;

  // Spectral Beer-Lambert floor filter per glass pane (adapts smoothly to Light Mode bright backdrop)
  vec3 refrFilterDark = glassTint * 0.90;
  refrFilterDark = mix(refrFilterDark, vec3(0.18, 0.10, 1.38) * 0.46, isViolet * 0.80);
  refrFilterDark = mix(refrFilterDark, vec3(0.04, 0.96, 0.010) * 0.32, isEmerald * 0.98);
  refrFilterDark = mix(refrFilterDark, vec3(0.28, 0.54, 1.10) * 0.50, isIceBlue * 0.64);
  refrFilterDark = mix(refrFilterDark, vec3(0.98, 1.00, 0.02) * 0.72, warmLime * 0.92);

  vec3 refrFilterLight = glassTint * 0.24;
  refrFilterLight = mix(refrFilterLight, vec3(0.21, 0.17, 0.84) * 0.21, isViolet * 0.92);
  refrFilterLight = mix(refrFilterLight, vec3(0.08, 0.32, 0.055) * 0.22, isEmerald * 0.95);
  refrFilterLight = mix(refrFilterLight, vec3(0.14, 0.28, 0.62) * 0.25, isIceBlue * 0.88);
  refrFilterLight = mix(refrFilterLight, vec3(0.38, 0.46, 0.13) * 0.26, warmLime * 0.95);
  vec3 refrFilter = mix(refrFilterDark, refrFilterLight, uThemeMode);

  // 2. Internal stained-glass transmission & proximity scatter from uLightPos
  float attenBody = 1.0 / (0.62 + 1.08 * dist * dist);
  float attenRim  = 1.0 / (0.35 + 0.44 * dist * dist);
  float keyPower = uLightIntensity * (1.0 + uPulse * 0.75);

  float NdotL = dot(N, L);
  float wrapDiff = clamp((NdotL + 0.45) / 1.45, 0.0, 1.0);
  float backScatter = pow(clamp(dot(V, -L), 0.0, 1.0), 1.85);

  vec3 transmitted = refractedFloor * refrFilter
                   + glassTint * (0.11 * wrapDiff + 0.18 * backScatter + 0.09) * attenBody * keyPower * mix(1.0, 0.16, uThemeMode);

  // Broad translucent ambient fill across panes (smoothly boosts frosted scatter toward light when hovering)
  float outerFill = (isIceBlue * 0.178 + warmLime * 0.150 + isViolet * 0.028 + isEmerald * 0.068) * uLightIntensity * mix(1.0, 0.12, uThemeMode);
  transmitted += glassTint * outerFill;
  transmitted += mix(glassTint, vec3(0.82, 0.88, 0.96), 0.48) * (0.14 * wrapDiff + 0.08 * backScatter) * (1.0 / (0.55 + 0.42 * dist * dist)) * keyPower * smoothstep(0.04, 0.85, length(uLightPos.xy - vec2(0.0134, 0.3171))) * mix(1.0, 0.55, uThemeMode);

  // Inner-corner milky light diffusion near the central point light (peaks > 1.0 linear for Blender Glare Bloom)
  float innerDecay = mix(1.38, 2.05, uThemeMode) + isEmerald * 0.72 + warmLime * 0.38;
  float innerGlow = exp(-dist * dist * innerDecay) * (mix(0.55, 0.22, uThemeMode) + isEmerald * mix(0.28, 0.08, uThemeMode) + warmLime * mix(1.44, 0.44, uThemeMode)) * keyPower;
  vec3 glowTint = mix(glassTint, vec3(0.98, 0.99, 1.0), mix(0.64, 0.78, uThemeMode));
  glowTint = mix(glowTint, vec3(0.18, 1.04, 0.08), isEmerald * (0.95 - 0.35 * uThemeMode));
  glowTint = mix(glowTint, vec3(0.48, 0.38, 1.12), isViolet * (0.50 - 0.15 * uThemeMode));
  glowTint = mix(glowTint, vec3(1.04, 1.06, 0.56), warmLime * (0.96 - 0.20 * uThemeMode));
  transmitted += glowTint * innerGlow;
  transmitted += vec3(0.32, 0.36, 0.28) * exp(-dist * dist * 4.50) * isEmerald * keyPower * mix(1.0, 0.42, uThemeMode);

  // Subtle shaded-glass dip on mid-section of TL Violet downward wall AND camera-facing right extruded wall
  float violetMidSpan = smoothstep(-0.88, -0.70, uWave) * (1.0 - smoothstep(-0.26, -0.08, uWave));
  float violetRightSpan = smoothstep(0.18, 0.36, vWave);
  float violetInnerMask = max(
    smoothstep(0.055, 0.0, dInnerV) * violetMidSpan,
    smoothstep(0.068, 0.0, dInnerU) * violetRightSpan
  );
  float violetInnerShadow = isViolet * violetInnerMask * smoothstep(0.06, 0.45, bevelFactor);
  transmitted *= (1.0 - violetInnerShadow * 0.12);

  // 3. Silky Blender Area-Light Frosted GGX Specular (pure uLightPos direction on hover) & Smooth Bevel Sheen
  float NdotV = max(dot(N, V), 0.001);
  float fresnel = pow(1.0 - NdotV, 2.30);
  vec2 lightDelta = uLightPos.xy - vec2(0.0134, 0.3171);
  float lightMove = smoothstep(0.04, 0.85, length(lightDelta));

  // Keep rest calibration at default pose, then switch cleanly to true uLightPos direction when cursor moves
  vec3 specLightPos = mix(uLightPos + vec3(-0.18, 0.30, 1.24), uLightPos + vec3(0.0, 0.0, 0.28), lightMove);
  vec3 Lspec = normalize(specLightPos - vWorldPos);
  vec3 Hspec = normalize(V + Lspec);
  float rArea = mix(0.4727, 0.32, lightMove);
  float rCoat = mix(0.22, 0.14, lightMove);
  float D_satin = distributionGGX(N, Hspec, rArea);
  float D_coat  = distributionGGX(N, Hspec, rCoat);
  float G_spec = geometrySchlickGGX(NdotV, rArea);
  vec3 F_spec = vec3(0.04) + 0.96 * pow(1.0 - max(dot(Hspec, V), 0.0), 4.0);
  float sheenTerm = (D_satin * G_spec) / max(4.0 * NdotV * max(dot(N, Lspec), 0.12), 0.12);
  float coatTerm  = (D_coat * geometrySchlickGGX(NdotV, rCoat)) / max(4.0 * NdotV * max(dot(N, Lspec), 0.12), 0.12);

  vec3 satinSpecTint = mix(vec3(0.94, 0.97, 0.98), clamp(glassTint * 1.20 + vec3(0.04), 0.0, 1.6), 0.78 + warmLime * 0.12);
  vec3 coatSpecTint = mix(vec3(1.0), clamp(glassTint + vec3(0.32), 0.0, 1.5), 0.30 + warmLime * 0.22);
  float specAtten = 1.0 / (0.26 + 0.56 * dist * dist);
  float specGain = 1.22 + 1.85 * lightMove;
  float frontHotspotSuppress = mix(1.0, 0.62 + 0.85 * isBevel, lightMove);
  vec3 specular = (satinSpecTint * sheenTerm * F_spec * (3.6 + 2.4 * fresnel) * frontHotspotSuppress
                 + coatSpecTint * coatTerm * (0.18 + 0.95 * isBevel + 0.45 * lightMove * isBevel))
                * max(dot(N, Lspec), 0.08) * specAtten * keyPower * specGain
                * (1.0 - isWall * 0.25) * (1.0 - violetInnerShadow * 0.75) * mix(1.0, 0.38, uThemeMode);

  // 4. Cycles Glass Edge Refraction & TIR Bevel Rim ("efek bias cahaya", > 1.0 linear for HDR Bloom)
  vec2 lightDirSafe = lightDelta / max(length(lightDelta), 0.001);
  vec3 lightBiasDir = normalize(uLightPos - vec3(0.0134, 0.3171, 0.0913) + vec3(-0.22, 0.48, 0.85) * (1.0 - lightMove));
  float interactiveSweep = 0.78 + 0.48 * clamp(dot(Ngeom, lightBiasDir) * 0.5 + 0.5, 0.0, 1.0);
  vec2 paneSide = vec2(sign(uWave + 0.0001), sign(vWave + 0.0001));
  float lightTilt = 1.0 + 0.48 * lightMove * clamp(dot(paneSide, lightDirSafe), -1.0, 1.0);

  // Studio edge catch & hover rim bias following true light direction L
  vec2 studioEdgeDir = normalize(mix(vec2(-0.52, 0.85), lightDirSafe, lightMove));
  vec2 outEdgeDir = normalize(vec2(sign(uWave + 0.0001) * smoothstep(0.18, 0.0, dOuterU), sign(vWave + 0.0001) * smoothstep(0.18, 0.0, dOuterV)) + vec2(0.0001));
  float edgeKey = mix(0.78 + 0.36 * clamp(dot(outEdgeDir, studioEdgeDir), -0.45, 1.0), 1.0, max(warmLime * 0.85, camOuterEdge * 0.75));
  float dirCatch = mix(1.0, 0.65 + 0.95 * clamp(dot(Ngeom, L) * 0.5 + 0.5, 0.0, 1.0), lightMove);

  // Chromatic prism dispersion along curved glass bevel edges & slab bias band
  vec3 prismShift = mix(vec3(1.0), vec3(0.95, 1.0, 1.05), clamp(Nlocal.x * 0.5 + 0.5, 0.0, 1.0) * clamp(outerRim + outerBias, 0.0, 1.0) * 0.45);
  vec3 baseRimTintDark = mix(glassTint * 0.92, vec3(0.98, 0.99, 1.0), 0.74);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.46, 1.02, 0.34), isEmerald * 0.86);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.76, 0.64, 1.12), isViolet * 0.80);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.88, 0.95, 1.00), isIceBlue * 0.78);
  baseRimTintDark = mix(baseRimTintDark, vec3(0.98, 1.02, 0.24), warmLime * 0.90);
  vec3 baseRimTintLight = mix(glassTint * 0.45, vec3(1.05, 1.06, 1.07), 0.82);
  vec3 baseRimTint = mix(baseRimTintDark, baseRimTintLight, uThemeMode);
  vec3 wallTint = mix(baseRimTint, glassTint * 1.08, isWall * 0.42 * (1.0 - camOuterEdge * 0.65) * (1.0 - uThemeMode * 0.55));
  vec3 rimColor = wallTint * prismShift;

  // Asymmetric Cycles edge optics: top/left refraction bias + monotonic outward wall rise + soft inner cross
  float emeraldTopWave = isEmerald * smoothstep(0.45, 0.85, vWave) * smoothstep(0.0, 0.085, dInnerU) * 0.68;
  float iceLeftLift = isIceBlue * smoothstep(0.115, 0.0, dLeftOuter) * 0.62;
  float iceRightCatch = isIceBlue * smoothstep(0.065, 0.0, dInnerU) * 0.24 * smoothDepth;
  float violetBotCorners = isViolet * smoothstep(0.052, 0.0, dInnerV) * (1.0 - violetMidSpan) * (1.0 - violetRightSpan * 0.85) * 0.22 * smoothDepth;
  float outerBoost = mix(1.16, 1.50, clamp(isViolet + isIceBlue, 0.0, 1.0)) + emeraldTopWave;
  float topLeftRim = topLeftBias * outerBoost * edgeKey + iceLeftLift;
  float camWallRim = monoWallRise * mix(0.92, 1.62, isIceBlue * 0.78 + warmLime);
  float innerTopCatch = smoothstep(0.055, 0.0, dInnerV) * smoothstep(-0.15, 0.65, Nlocal.y) * (isIceBlue * 0.50 + warmLime * 0.40);
  float emeraldInnerSoft = smoothstep(0.045, 0.0, dInner) * isEmerald * 0.12 * smoothDepth;
  float slabRim = (topLeftRim + camWallRim + innerTopCatch + iceRightCatch + violetBotCorners + emeraldInnerSoft + cornerBoost * 0.50 * edgeKey) * lightTilt * dirCatch;

  // Strictly monotonic bevel profile on camera-facing walls
  float shapedBevel = mix(outerRim, smoothstep(0.08, 0.72, bevelFactor), camOuterEdge);
  float bevelGlow = shapedBevel * smoothDepth * interactiveSweep * smoothstep(0.0, 0.055, dInner) * (1.0 - camOuterEdge * 0.55);
  float rimAmp = (bevelGlow * 0.48 + slabRim) * (0.84 + 0.52 * attenRim * keyPower) * (1.0 - violetInnerShadow * 0.65) * mix(1.0, 0.82, uThemeMode);
  float fresnelSuppress = (1.0 - camOuterEdge * 0.85) * (1.0 - violetInnerShadow * 0.65) * (1.0 - isWall * 0.35);
  vec3 rimLight = rimColor * (fresnel * (0.08 + 0.14 * attenRim * keyPower) * fresnelSuppress + rimAmp);

  // 5. Minimal studio ambient fill
  vec3 studioAmbient = glassTint * (0.020 + 0.014 * clamp(N.y * 0.5 + 0.5, 0.0, 1.0));

  // Click energy wave
  float wave = sin(length(vWorldPos.xy) * 6.0 - uTime * 8.0) * 0.5 + 0.5;
  vec3 pulseGlow = glassTint * uPulse * (0.22 + 0.18 * wave);

  // Output true Linear HDR (RGBA16F in WebGL2 MSAA or RGBM in WebGL1 fallback)
  vec3 linearOut = studioAmbient + transmitted + specular + rimLight + pulseGlow;
  gl_FragColor = packHdr(linearOut, uLinearHdr);
}
`;

export const FLOOR_VERTEX_SHADER = /* glsl */ `
attribute vec3 aPosition;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;

varying vec3 vWorldPos;

void main() {
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = uProjection * uView * worldPos;
}
`;

export const FLOOR_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform vec3 uLightPos;
uniform float uLightIntensity;
uniform float uPulse;
uniform float uPaletteMode;
uniform float uThemeMode;
uniform vec2 uResolution;
uniform float uLinearHdr;

varying vec3 vWorldPos;

${AGX_AND_FLOOR_GLSL}

void main() {
  vec3 linearOut = evalStudioFloorWithVig(
    vWorldPos.xy,
    gl_FragCoord.xy,
    uResolution,
    uLightPos,
    uLightIntensity,
    uPulse,
    uPaletteMode,
    uThemeMode
  );
  gl_FragColor = packHdr(linearOut, uLinearHdr);
}
`;

export const TEXT_VERTEX_SHADER = /* glsl */ `
attribute vec3 aPosition;
attribute vec2 aUv;

uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;

varying vec3 vWorldPos;
varying vec2 vUv;

void main() {
  vUv = aUv;
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = uProjection * uView * worldPos;
}
`;

export const TEXT_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uTextMap;
uniform vec3 uBaseColor;
uniform vec3 uGlowColor;
uniform vec3 uLightPos;
uniform float uLightIntensity;
uniform float uPulse;
uniform float uPaletteMode;
uniform float uThemeMode;
uniform vec2 uResolution;
uniform vec2 uQuadSize;
uniform vec3 uCameraPos;
uniform float uIsAccent;
uniform float uLinearHdr;

varying vec3 vWorldPos;
varying vec2 vUv;

${AGX_AND_FLOOR_GLSL}

void main() {
  // Project camera ray cleanly back onto studio floor plane z = -0.88 so backdrop luminance has zero quad seam
  vec3 rayToFrag = normalize(vWorldPos - uCameraPos);
  float tFloor = (-0.88 - vWorldPos.z) / min(rayToFrag.z, -0.20);
  vec2 floorWorldXY = vWorldPos.xy + rayToFrag.xy * tFloor;

  vec3 floorBg = evalStudioFloorWithVig(
    floorWorldXY,
    gl_FragCoord.xy,
    uResolution,
    uLightPos,
    uLightIntensity,
    uPulse,
    uPaletteMode,
    uThemeMode
  );

  // uTextMap: R = mipmapped glyph alpha, G = SDF (0.5 = contour), B = wide caustic halo
  vec3 tex0 = texture2D(uTextMap, vUv).rgb;
  float frontAlpha = tex0.r;
  float sdf = tex0.g;

  // Exact Blender Solidify 3D parallax extrusion: trace 5 compact depth steps along -V into UV space
  vec3 V = normalize(uCameraPos - vWorldPos);
  vec2 parallaxUv = -(V.xy / max(V.z, 0.25)) * (0.068 / max(uQuadSize, vec2(0.1)));

  float wallCover = 0.0;
  float wallDepth = 0.0;
  vec2 wallSdfUv = vUv;
  for (int i = 1; i <= 5; i++) {
    float t = float(i) * 0.20;
    vec2 sUv = clamp(vUv + parallaxUv * t, vec2(0.002), vec2(0.998));
    float sAlpha = texture2D(uTextMap, sUv).r;
    if (sAlpha > wallCover) {
      wallCover = sAlpha;
      wallDepth = t;
      wallSdfUv = sUv;
    }
  }
  float sideWall = clamp(wallCover - frontAlpha, 0.0, 1.0);

  // Estimate 2D contour normals from SDF central differences for both curved front bevel & 3D side wall
  vec2 eps = mix(vec2(1.0 / 1024.0, 1.0 / 512.0), vec2(1.0 / 512.0, 1.0 / 256.0), uIsAccent) * 1.6;
  float fgL = texture2D(uTextMap, clamp(vUv - vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float fgR = texture2D(uTextMap, clamp(vUv + vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float fgD = texture2D(uTextMap, clamp(vUv - vec2(0.0, eps.y), 0.0, 1.0)).g;
  float fgU = texture2D(uTextMap, clamp(vUv + vec2(0.0, eps.y), 0.0, 1.0)).g;
  vec2 frontGrad = vec2(fgL - fgR, fgD - fgU);
  float frontGradLen = length(frontGrad);
  vec2 frontEdgeDir2D = frontGradLen > 1e-4 ? (frontGrad / frontGradLen) : vec2(0.0, -1.0);

  float gL = texture2D(uTextMap, clamp(wallSdfUv - vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float gR = texture2D(uTextMap, clamp(wallSdfUv + vec2(eps.x, 0.0), 0.0, 1.0)).g;
  float gD = texture2D(uTextMap, clamp(wallSdfUv - vec2(0.0, eps.y), 0.0, 1.0)).g;
  float gU = texture2D(uTextMap, clamp(wallSdfUv + vec2(0.0, eps.y), 0.0, 1.0)).g;
  vec2 edgeGrad = vec2(gL - gR, gD - gU); // Points outward from glyph interior
  float gradLen = length(edgeGrad);
  vec2 edgeDir2D = gradLen > 1e-4 ? (edgeGrad / gradLen) : vec2(0.0, -1.0);
  vec3 Nwall = normalize(vec3(edgeDir2D * 0.90, 0.42));

  // Smooth 3D convex/beveled glass normal across each letter stroke for true curved GGX specular
  float bevelSlope = smoothstep(0.92, 0.48, sdf) * 0.62;
  vec3 Nglyph = normalize(vec3(frontEdgeDir2D * bevelSlope, sqrt(max(1.0 - bevelSlope * bevelSlope, 0.15))));

  // Cycles Point Light 3D falloff (WindowF / WindowF2 have Emission Strength = 0.0)
  vec3 lightVec = uLightPos - vWorldPos;
  float dist = length(lightVec);
  vec3 L = lightVec / max(dist, 0.0001);

  float atten = 1.0 / (0.28 + 0.24 * dist * dist);
  float keyPower = uLightIntensity * (1.0 + uPulse * 0.75);
  float directLight = atten * keyPower;
  float ambientFloor = 0.085;

  // Directional entrance & internal light-piped exit refraction bias relative to live light direction L.xy
  vec2 lightDir2D = L.xy / max(length(L.xy), 1e-4);
  float towardLight = smoothstep(-0.25, 0.90, dot(edgeDir2D, lightDir2D));
  float exitBias = smoothstep(-0.35, 0.92, dot(edgeDir2D, -lightDir2D));

  // Physical colored floor transmission (Transmission=1.0, Roughness=1.0) & Light Mode Charcoal/Emerald albedo
  vec3 glassAlbedoDark = mix(vec3(0.89, 0.93, 0.94), vec3(0.145, 0.96, 0.075), uIsAccent);
  vec3 glassAlbedoLight = mix(vec3(0.068, 0.072, 0.074), vec3(0.068, 0.42, 0.036), uIsAccent);
  vec3 glassAlbedo = mix(glassAlbedoDark, glassAlbedoLight, uThemeMode);
  vec3 frontTransmission = floorBg * glassAlbedo * (mix(0.45, 0.30, uThemeMode) + mix(0.55, 0.25, uThemeMode) * clamp(directLight, 0.0, 1.5));
  float lightScatter = ambientFloor + (0.94 + 0.28 * max(L.z, 0.0)) * directLight * mix(1.0, 0.85, uThemeMode);

  // Responsive 2-lobe GGX glass specular on curved glyph front/bevel normals (true uLightPos direction on hover)
  vec2 lightDelta = uLightPos.xy - vec2(0.0134, 0.3171);
  float lightMove = smoothstep(0.04, 0.85, length(lightDelta));
  vec3 specLightPos = mix(uLightPos + vec3(-0.12, 0.25, 1.15), uLightPos + vec3(0.0, 0.0, 0.26), lightMove);
  vec3 Lspec = normalize(specLightPos - vWorldPos);
  vec3 Hspec = normalize(V + Lspec);
  float NdotV = max(dot(Nglyph, V), 0.001);
  float rText = mix(0.44, 0.22, lightMove);
  float rBevel = mix(0.20, 0.12, lightMove);
  float D_satin = distributionGGX(Nglyph, Hspec, rText);
  float D_bevel = distributionGGX(Nglyph, Hspec, rBevel);
  float G_satin = geometrySchlickGGX(NdotV, rText);
  float G_bevel = geometrySchlickGGX(NdotV, rBevel);
  vec3 F_spec = vec3(0.04) + 0.96 * pow(1.0 - max(dot(Hspec, V), 0.0), 4.0);
  float sheenTerm = (D_satin * G_satin) / max(4.0 * NdotV * max(dot(Nglyph, Lspec), 0.12), 0.12);
  float bevelTerm = (D_bevel * G_bevel) / max(4.0 * NdotV * max(dot(Nglyph, Lspec), 0.12), 0.12);

  float specAtten = 1.0 / (0.22 + 0.55 * dist * dist);
  float specGain = 1.15 + 2.45 * lightMove;
  float bevelWeight = smoothstep(0.84, 0.46, sdf);
  vec3 satinSpecTint = mix(mix(vec3(0.92, 0.95, 0.96), vec3(0.32, 1.00, 0.20), uIsAccent), mix(vec3(0.32, 0.34, 0.36), vec3(0.14, 0.60, 0.10), uIsAccent), uThemeMode);
  vec3 bevelSpecTint = mix(mix(vec3(0.96, 0.98, 0.99), vec3(0.54, 1.12, 0.36), uIsAccent), mix(vec3(0.42, 0.44, 0.46), vec3(0.22, 0.72, 0.16), uThemeMode), uThemeMode);
  vec3 frontGGX = (satinSpecTint * sheenTerm * F_spec * 1.45 + bevelSpecTint * bevelTerm * (0.18 + 0.72 * bevelWeight))
                * max(dot(Nglyph, Lspec), 0.08) * specAtten * keyPower * specGain
                * mix(1.0, mix(0.18, 0.65, lightMove), uThemeMode);

  float innerMask = smoothstep(0.42, 0.98, sdf);
  float rimSoft = smoothstep(0.90, 0.44, sdf);
  vec3 faceTint = glassAlbedo * lightScatter * mix(1.02, 0.88, innerMask * (1.0 - exitBias * 0.65));
  faceTint += glassAlbedo * rimSoft * (0.10 + 0.38 * exitBias + 0.14 * towardLight) * directLight * mix(1.0, 0.30, uThemeMode);
  vec3 frontFaceCol = mix(frontTransmission, faceTint, mix(0.86, 0.78, uThemeMode)) + frontGGX;

  // 3D Extruded Solidify walls: bright directional light-piping + crisp GGX edge catchlights
  float wallNdotL = clamp(dot(Nwall, L) * 0.5 + 0.5, 0.0, 1.0);
  float wallNdotV = max(dot(Nwall, V), 0.05);
  float wallSpec = distributionGGX(Nwall, Hspec, rBevel) * geometrySchlickGGX(wallNdotV, rBevel)
                 / max(4.0 * wallNdotV * max(dot(Nwall, Lspec), 0.12), 0.12);
  float wallDepthFade = 1.0 - 0.22 * wallDepth;
  vec3 wallGlowDark = mix(vec3(1.18, 1.22, 1.25), vec3(0.20, 1.92, 0.10), uIsAccent);
  vec3 wallGlowLight = mix(vec3(0.082, 0.086, 0.090), vec3(0.090, 0.54, 0.050), uIsAccent);
  vec3 wallGlowTint = mix(wallGlowDark, wallGlowLight, uThemeMode);
  vec3 wallCol = wallGlowTint
               * (ambientFloor * 0.75 + (0.70 * exitBias + 0.38 * towardLight + 0.84 * wallNdotL) * directLight * mix(1.0, 0.48, uThemeMode))
               * wallDepthFade
               + bevelSpecTint * wallSpec * max(dot(Nwall, Lspec), 0.08) * specAtten * keyPower * specGain * 0.55 * wallDepthFade * mix(1.0, mix(0.15, 0.55, lightMove), uThemeMode);

  // Clean studio floor behind letters (zero shifted glyph echo; soft optical glow from Bloom pass)
  float outsideMask = 1.0 - clamp(frontAlpha + sideWall * 0.85, 0.0, 1.0);
  vec3 floorWithCaustic = floorBg + uGlowColor * tex0.b * outsideMask * (0.08 * uPulse);

  // Anti-aliased SDF/trilinear blend -> linear HDR output
  float aaFront = mix(smoothstep(0.04, 0.96, frontAlpha), smoothstep(0.43, 0.57, sdf), 0.35);
  vec3 comp = mix(floorWithCaustic, wallCol, smoothstep(0.04, 0.96, sideWall) * 0.94);
  comp = mix(comp, frontFaceCol, aaFront);
  gl_FragColor = packHdr(comp, uLinearHdr);
}
`;

export const POST_VERTEX_SHADER = /* glsl */ `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const BLOOM_BLUR_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uInputTex;
uniform vec2 uTexelSize;
uniform vec2 uDirection;
uniform float uDoThreshold;
uniform float uThemeMode;
uniform float uLinearHdr;

varying vec2 vUv;

${AGX_AND_FLOOR_GLSL}

vec3 sampleInput(vec2 uv) {
  vec3 c = unpackHdr(texture2D(uInputTex, clamp(uv, vec2(0.001), vec2(0.999))), uLinearHdr);
  if (uDoThreshold > 0.5) {
    // Blender Compositor Glare (Bloom): raise threshold in Light Mode so studio floor stays crisp
    float thresh = mix(1.0, 3.80, uThemeMode);
    float lum = max(c.r, max(c.g, c.b));
    float soft = clamp((lum - (thresh - 0.10)) / 0.20, 0.0, 1.0);
    float knee = soft * soft * 0.10;
    float contrib = max(lum - thresh, knee) / max(lum, 1e-4);
    return min(c * contrib, vec3(6.0));
  }
  return c;
}

void main() {
  // Wide 9-tap Gaussian filter (matching Glare Size = 0.20 silky Bloom halo)
  vec2 stepUv = uTexelSize * uDirection;
  vec3 sum = sampleInput(vUv) * 0.227027;
  sum += sampleInput(vUv + stepUv * 1.384615) * 0.194595;
  sum += sampleInput(vUv - stepUv * 1.384615) * 0.194595;
  sum += sampleInput(vUv + stepUv * 3.230769) * 0.121622;
  sum += sampleInput(vUv - stepUv * 3.230769) * 0.121622;
  sum += sampleInput(vUv + stepUv * 5.100000) * 0.070270;
  sum += sampleInput(vUv - stepUv * 5.100000) * 0.070270;
  gl_FragColor = packHdr(sum, uLinearHdr);
}
`;

export const COMPOSITE_AGX_SHADER = /* glsl */ `
precision highp float;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform float uPulse;
uniform float uThemeMode;
uniform vec2 uTexelSize;
uniform float uLinearHdr;

varying vec2 vUv;

${AGX_AND_FLOOR_GLSL}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 evalAgx(vec2 uv) {
  vec2 clampedUv = clamp(uv, vec2(0.0005), vec2(0.9995));
  vec3 sceneLinear = unpackHdr(texture2D(uSceneTex, clampedUv), uLinearHdr);
  vec3 bloomLinear = unpackHdr(texture2D(uBloomTex, clampedUv), uLinearHdr);
  // Blender Mix(ADD) + Glare(Strength = 0.20) prior to AgX View Transform
  return agxToneMap(sceneLinear + bloomLinear * (mix(0.22, 0.15, uThemeMode) + 0.16 * uPulse));
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  // Post-AgX edge-directed optical FXAA smoothing (works on top of WebGL2 4x MSAA & WebGL1 fallback)
  vec3 rgbM  = evalAgx(vUv);
  vec3 rgbNW = evalAgx(vUv + vec2(-1.0, -1.0) * uTexelSize);
  vec3 rgbNE = evalAgx(vUv + vec2( 1.0, -1.0) * uTexelSize);
  vec3 rgbSW = evalAgx(vUv + vec2(-1.0,  1.0) * uTexelSize);
  vec3 rgbSE = evalAgx(vUv + vec2( 1.0,  1.0) * uTexelSize);

  float lM  = luma(rgbM);
  float lNW = luma(rgbNW);
  float lNE = luma(rgbNE);
  float lSW = luma(rgbSW);
  float lSE = luma(rgbSE);

  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  float contrast = lMax - lMin;

  vec3 outCol = rgbM;
  if (contrast > max(0.0312, lMax * 0.125)) {
    vec2 dir;
    dir.x = -((lNW + lNE) - (lSW + lSE));
    dir.y =  ((lNW + lSW) - (lNE + lSE));
    float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
    float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
    dir = clamp(dir * rcpDirMin, vec2(-4.0), vec2(4.0)) * uTexelSize;

    vec3 rgbA = 0.5 * (evalAgx(vUv + dir * (1.0 / 3.0 - 0.5)) + evalAgx(vUv + dir * (2.0 / 3.0 - 0.5)));
    vec3 rgbB = rgbA * 0.5 + 0.25 * (evalAgx(vUv + dir * -0.5) + evalAgx(vUv + dir * 0.5));
    float lB = luma(rgbB);
    vec3 aaCol = (lB < lMin || lB > lMax) ? rgbA : rgbB;
    outCol = mix(rgbM, aaCol, 0.85);
  }

  float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(max(outCol + dither, 0.0), 1.0);
}
`;
