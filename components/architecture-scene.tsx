"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line, MeshTransmissionMaterial, OrbitControls } from "@react-three/drei";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

function Tower({ position, size, floors, columns, tone }: { position: [number, number, number]; size: [number, number, number]; floors: number; columns: number; tone: string }) {
  const windows = useRef<THREE.InstancedMesh>(null);
  const windowGeometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const windowMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: "#d6ff3f", transparent: true, opacity: 0.74 }), []);
  const count = floors * columns;
  useEffect(() => {
    if (!windows.current) return;
    const object = new THREE.Object3D(); const [width, height, depth] = size; let index = 0;
    for (let floor = 0; floor < floors; floor++) for (let column = 0; column < columns; column++) {
      object.position.set(-width / 2 + ((column + 1) * width) / (columns + 1), -height / 2 + ((floor + 1) * height) / (floors + 1), depth / 2 + 0.02);
      object.scale.set((width / (columns + 1)) * 0.42, (height / (floors + 1)) * 0.18, 0.02); object.updateMatrix(); windows.current.setMatrixAt(index++, object.matrix);
    }
    windows.current.instanceMatrix.needsUpdate = true;
  }, [columns, floors, size]);
  return <group position={position}><mesh castShadow><boxGeometry args={size} /><meshStandardMaterial color={tone} metalness={0.72} roughness={0.22} /></mesh><instancedMesh ref={windows} args={[windowGeometry, windowMaterial, count]} /><mesh position={[0, size[1] / 2 + .02, 0]}><boxGeometry args={[size[0] + .08, .035, size[2] + .08]} /><meshBasicMaterial color="#d6ff3f" /></mesh></group>;
}

function Hologram({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (ref.current) { ref.current.rotation.y = clock.elapsedTime * .18; ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * .7) * .07; } });
  return <group ref={ref} position={position} scale={scale}><mesh><icosahedronGeometry args={[.75, 1]} /><meshBasicMaterial color="#d6ff3f" wireframe transparent opacity={.32} /></mesh><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.02, .012, 8, 64]} /><meshBasicMaterial color="#087f5b" transparent opacity={.8} /></mesh><Line points={[[-1.25, 0, 0], [1.25, 0, 0]]} color="#d6ff3f" lineWidth={.7} transparent opacity={.62} /></group>;
}

function District() {
  const group = useRef<THREE.Group>(null); const { pointer } = useThree();
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  useFrame(({ clock }) => { if (!group.current || reduced) return; group.current.rotation.y += (pointer.x * .09 + Math.sin(clock.elapsedTime * .13) * .018 - group.current.rotation.y) * .025; group.current.rotation.x += (-pointer.y * .035 - group.current.rotation.x) * .025; });
  return <group ref={group} position={[.1, -.72, 0]}>
    <mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[14, 9]} /><meshStandardMaterial color="#071b1b" metalness={.5} roughness={.38} /></mesh>
    <gridHelper args={[13, 26, "#087f5b", "#153c39"]} position={[0, -1.27, 0]} />
    <Tower position={[-2.15, .3, -.9]} size={[1.5, 3.5, 1.35]} floors={11} columns={5} tone="#153d3b" />
    <Tower position={[0, .78, -.35]} size={[1.95, 4.45, 1.55]} floors={14} columns={6} tone="#1e5650" />
    <Tower position={[2.15, .08, -1]} size={[1.4, 2.9, 1.2]} floors={9} columns={4} tone="#0d2a2a" />
    <Tower position={[1.05, -.35, 1.15]} size={[1.25, 2.05, 1.1]} floors={6} columns={4} tone="#16423e" />
    <mesh position={[0, -.86, .62]}><boxGeometry args={[5.8, .55, 1.35]} /><meshStandardMaterial color="#102c2c" metalness={.66} roughness={.24} /></mesh>
    <Line points={[[-4, -1.25, 1.4], [4, -1.25, 1.4]]} color="#d6ff3f" lineWidth={1.1} transparent opacity={.7} />
    <Hologram position={[2.85, 1.95, .2]} scale={.64} /><Hologram position={[-3.1, 1.8, .2]} scale={.43} />
    <Float speed={reduced ? 0 : .5} rotationIntensity={reduced ? 0 : .18} floatIntensity={reduced ? 0 : .2}><mesh position={[0, 3.05, -.4]}><octahedronGeometry args={[.32, 0]} /><MeshTransmissionMaterial color="#d6ff3f" emissive="#087f5b" emissiveIntensity={1.5} roughness={.08} thickness={.3} transmission={.72} /></mesh></Float>
  </group>;
}

function Fallback() { return <div className="scene-fallback" aria-hidden="true" />; }
class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> { state = { failed: false }; static getDerivedStateFromError() { return { failed: true }; } componentDidCatch() {} render() { return this.state.failed ? this.props.fallback : this.props.children; } }

export function ArchitectureScene() {
  const [useFallback, setUseFallback] = useState(false);
  useEffect(() => { const mobile = window.matchMedia("(max-width: 640px)"); const update = () => setUseFallback(mobile.matches); update(); mobile.addEventListener("change", update); return () => mobile.removeEventListener("change", update); }, []);
  if (useFallback) return <Fallback />;
  return <SceneBoundary fallback={<Fallback />}><div className="scene-mount" aria-hidden="true"><Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.6, 9.2], fov: 38 }} gl={{ antialias: true, alpha: true }}><color attach="background" args={["#061313"]} /><fog attach="fog" args={["#061313", 8, 21]} /><ambientLight intensity={.55} /><directionalLight position={[4, 7, 5]} intensity={2.6} color="#d6ffb7" /><pointLight position={[-4, 3, 2]} intensity={12} distance={10} color="#087f5b" /><pointLight position={[4, 1, 2]} intensity={8} distance={8} color="#d6ff3f" /><District /><OrbitControls enableZoom={false} enablePan={false} enableRotate={false} /></Canvas></div></SceneBoundary>;
}
