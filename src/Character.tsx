import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/* Katreddi Harish — 3D character (idle breathing + wave)
   Model: public/models/harish-character.glb
   The loader accepts a raw binary GLB, and also a base64-encoded copy
   (the GitHub connector used to deploy this site only pushes UTF-8 text,
   so the deployed .glb is base64(gzip(GLB)) text that is decoded and
   inflated here to the exact original GLB bytes before parsing).
   Replacing it with a raw binary GLB later needs no code change. */

const MODEL_URL = `${window.location.pathname.startsWith('/Protfoilio-') ? '/Protfoilio-/' : '/'}models/harish-character.glb`;

async function fetchModelBuffer(onProgress: (pct: number) => void): Promise<ArrayBuffer> {
  const res = await fetch(MODEL_URL);
  if (!res.ok) throw new Error('Model request failed: ' + res.status);
  const total = Number(res.headers.get('content-length')) || 0;
  let buffer: ArrayBuffer;
  if (res.body && res.body.getReader) {
    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let received = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        received += value.length;
        if (total) onProgress(Math.min(99, Math.round((received / total) * 100)));
      }
    }
    const bytes = new Uint8Array(received);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    buffer = bytes.buffer;
  } else {
    buffer = await res.arrayBuffer();
  }
  const head = new Uint8Array(buffer.slice(0, 4));
  const isRawGlb = head[0] === 0x67 && head[1] === 0x6c && head[2] === 0x54 && head[3] === 0x46; // "glTF"
  if (isRawGlb) return buffer;
  const text = new TextDecoder().decode(buffer).replace(/\s+/g, '');
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) { // gzip
    if ('DecompressionStream' in window) {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      return await new Response(stream).arrayBuffer();
    }
    // @ts-ignore - CDN fallback for browsers without DecompressionStream
    const pako = await import('https://cdn.jsdelivr.net/npm/pako@2.1.0/+esm');
    return pako.ungzip(bytes).buffer;
  }
  return bytes.buffer;
}

type Rig = {
  mixer: THREE.AnimationMixer;
  idle: THREE.AnimationAction | null;
  wave: THREE.AnimationAction | null;
};

function CharacterModel({ waveSignal, onStatus }: { waveSignal: number; onStatus: (s: string) => void }) {
  const group = useRef<THREE.Group>(null);
  const rig = useRef<Rig | null>(null);
  const waving = useRef(false);
  const [model, setModel] = useState<THREE.Object3D | null>(null);
  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const playIdle = (fade = 0.45) => {
    const r = rig.current;
    if (!r || !r.idle) return;
    r.idle.reset().setLoop(THREE.LoopRepeat, Infinity).fadeIn(fade).play();
    waving.current = false;
  };

  const playWave = () => {
    const r = rig.current;
    if (!r || !r.wave || waving.current) return;
    waving.current = true;
    r.wave.reset().setLoop(THREE.LoopOnce, 1);
    r.wave.clampWhenFinished = true;
    if (r.idle) r.idle.fadeOut(0.3);
    r.wave.fadeIn(0.3).play();
    onStatus('Harish waves hello');
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const buffer = await fetchModelBuffer((pct) => onStatus('Loading 3D character… ' + pct + '%'));
        if (cancelled) return;
        onStatus('Preparing character…');
        const gltf: any = await new GLTFLoader().parseAsync(buffer, '');
        if (cancelled) return;
        const scene: THREE.Object3D = gltf.scene;
        const box = new THREE.Box3().setFromObject(scene);
        const centre = box.getCenter(new THREE.Vector3());
        scene.position.x -= centre.x;
        scene.position.z -= centre.z;
        scene.position.y -= box.min.y;
        const mixer = new THREE.AnimationMixer(scene);
        const find = (name: string) => {
          const clip = gltf.animations.find((a: any) => a.name === name) ||
            gltf.animations.find((a: any) => a.name.startsWith(name));
          return clip ? mixer.clipAction(clip) : null;
        };
        rig.current = { mixer, idle: find('Idle_Breathing'), wave: find('Wave_Gesture') };
        mixer.addEventListener('finished', (e: any) => {
          if (rig.current?.wave && e.action === rig.current.wave) {
            rig.current.wave.fadeOut(0.4);
            playIdle(0.4);
            onStatus('Idle — breathing');
          }
        });
        setModel(scene);
        if (rig.current.idle) playIdle(0.2);
        onStatus(rig.current.wave ? 'Idle — breathing. Tap “Wave hello”.' : 'Character loaded.');
        if (!reducedMotion && rig.current.wave) window.setTimeout(playWave, 1400);
      } catch (err) {
        console.error('Character load failed', err);
        if (!cancelled) onStatus('3D character could not load — the rest of the portfolio still works.');
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (waveSignal > 0) playWave();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waveSignal]);

  useFrame((state, dt) => {
    if (rig.current && !reducedMotion) rig.current.mixer.update(Math.min(dt, 0.05));
    if (group.current && !reducedMotion) {
      const targetY = state.pointer.x * 0.28;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.06;
    }
  });

  return (
    <group ref={group} position={[0, -0.92, 0]}>
      {model && <primitive object={model} />}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <circleGeometry args={[0.62, 48]} />
        <meshBasicMaterial color="#6e1020" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[0.62, 0.645, 64]} />
        <meshBasicMaterial color="#c9c9c9" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function CharacterStage() {
  const [status, setStatus] = useState('Loading 3D character…');
  const [waveSignal, setWaveSignal] = useState(0);
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrap.current || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting),
      { threshold: 0.02 },
    );
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        camera={{ position: [0, 0.15, 4.35], fov: 34 }}
        dpr={[1, 2]}
        frameloop={visible ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <hemisphereLight args={[0xffffff, 0x1a0d12, 1.15]} />
        <directionalLight position={[2.5, 3.5, 3]} intensity={2.4} />
        <directionalLight position={[-3, 2, -2.5]} color="#8a1830" intensity={1.6} />
        <directionalLight position={[-2.5, 1.2, 3]} color="#c9c9c9" intensity={0.55} />
        <Stars radius={35} depth={20} count={650} factor={2} saturation={0} fade />
        <CharacterModel waveSignal={waveSignal} onStatus={setStatus} />
      </Canvas>
      <div style={{
        position: 'absolute', left: '8%', bottom: '14%', zIndex: 3,
        display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap',
      }}>
        <button
          type="button"
          onClick={() => setWaveSignal((n) => n + 1)}
          style={{
            background: '#79182e', color: '#f2f1ef', border: '1px solid #a52a48',
            padding: '10px 16px', font: '10px "DM Mono", monospace',
            letterSpacing: '.1em', cursor: 'pointer',
          }}
        >
          WAVE HELLO
        </button>
        <span style={{ color: '#999', font: '10px "DM Mono", monospace', letterSpacing: '.08em' }}>
          {status}
        </span>
      </div>
    </div>
  );
}
