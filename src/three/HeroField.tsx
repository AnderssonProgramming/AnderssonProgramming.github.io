import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { pointer } from '../lib/motion';

/*
 * The hero's real-time scene: a plane of points displaced on the GPU by layered simplex noise,
 * with a ripple that follows the pointer. Everything moves in the vertex shader, so a phone
 * handles tens of thousands of points; the CPU only updates four uniforms per frame.
 */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vHeight;
  varying float vFade;

  // Ashima/Stefan Gustavson 3D simplex noise (MIT)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  void main() {
    vec3 p = position;
    float t = uTime * 0.12;
    float h = snoise(vec3(p.x * 0.18, p.y * 0.18, t)) * 0.9
            + snoise(vec3(p.x * 0.45, p.y * 0.45, t * 1.7)) * 0.25;
    // ripple travelling out from the pointer, projected onto the plane
    float d = distance(p.xy, uPointer * vec2(7.0, 4.0));
    h += sin(d * 2.2 - uTime * 2.4) * exp(-d * 0.55) * 0.55;
    p.z += h;
    vHeight = h;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (1.0 / -mv.z);
    // fade the far edges so the field has no hard border
    vFade = smoothstep(9.0, 4.0, length(p.xy * vec2(0.8, 1.25)));
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vHeight;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, r);
    vec3 col = mix(uColorB, uColorA, smoothstep(-0.6, 0.9, vHeight));
    gl_FragColor = vec4(col, soft * vFade * uOpacity);
  }
`;

function Field({ dark, animate, density }: { dark: boolean; animate: boolean; density: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { gl, invalidate } = useThree();

  const geometry = useMemo(() => {
    const cols = density;
    const rows = Math.round(density * 0.6);
    const positions = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        positions[i++] = (x / (cols - 1) - 0.5) * 18;
        positions[i++] = (y / (rows - 1) - 0.5) * 11;
        positions[i++] = 0;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [density]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 8 },
      uPointer: { value: new THREE.Vector2(0.25, 0.1) },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uSize: { value: 26 },
      uColorA: { value: new THREE.Color('#ff5a1f') },
      uColorB: { value: new THREE.Color('#3d7bff') },
      uOpacity: { value: 0.85 },
    }),
    [gl],
  );

  // brand orange over blue on dark; deeper tones and lower opacity on the light theme.
  // Uniforms change through the material (a ref), never the memoised initial object.
  useEffect(() => {
    const u = material.current?.uniforms;
    if (!u) return;
    u.uColorA.value.set(dark ? '#ff7a45' : '#e8460c');
    u.uColorB.value.set(dark ? '#3d7bff' : '#2a5fe6');
    u.uOpacity.value = dark ? 0.85 : 0.6;
    invalidate();
  }, [dark, invalidate]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    // read the material from the frame state: values captured by the hook are frozen for the compiler
    const field = state.scene.getObjectByName('hero-field') as THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> | undefined;
    const u = field?.material.uniforms;
    if (!animate || !u) return;
    u.uTime.value += Math.min(delta, 0.05);
    const target = u.uPointer.value;
    target.x += (pointer.x - target.x) * 0.05;
    target.y += (pointer.y - target.y) * 0.05;
    state.camera.position.x += (pointer.x * 0.6 - state.camera.position.x) * 0.03;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <points name="hero-field" geometry={geometry} rotation={[-1.05, 0, 0]} position={[0, -0.6, 0]}>
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export default function HeroField({ dark, animate, density }: { dark: boolean; animate: boolean; density: number }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      frameloop={animate ? 'always' : 'demand'}
    >
      <Field dark={dark} animate={animate} density={density} />
    </Canvas>
  );
}
