"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

function Building({ position, size, floors, columns, tone }: { position: [number, number, number]; size: [number, number, number]; floors: number; columns: number; tone: string }) {
  const windows = useRef<THREE.InstancedMesh>(null);
  const windowGeometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const windowMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#102725", metalness: 0.2, roughness: 0.24 }), []);
  const count = floors * columns;
  useEffect(() => {
    if (!windows.current) return;
    const object = new THREE.Object3D();
    const [width, height, depth] = size;
    let index = 0;
    for (let floor = 0; floor < floors; floor++) {
      for (let column = 0; column < columns; column++) {
        object.position.set(-width / 2 + ((column + 1) * width) / (columns + 1), -height / 2 + ((floor + 1) * height) / (floors + 1), depth / 2 + 0.013);
        object.scale.set((width / (columns + 1)) * 0.58, (height / (floors + 1)) * 0.48, 0.025);
        object.updateMatrix();
        windows.current.setMatrixAt(index++, object.matrix);
      }
    }
    windows.current.instanceMatrix.needsUpdate = true;
  }, [columns, count, floors, size]);

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={tone} metalness={0.32} roughness={0.28} />
      </mesh>
      <instancedMesh ref={windows} args={[windowGeometry, windowMaterial, count]} castShadow />
      <mesh position={[0, size[1] / 2 + 0.025, 0]}>
        <boxGeometry args={[size[0] + 0.08, 0.045, size[2] + 0.08]} />
        <meshStandardMaterial color="#d6ff3f" emissive="#8aa919" emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

function District() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  useFrame(({ clock }) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += (pointer.x * 0.07 + Math.sin(clock.elapsedTime * 0.16) * 0.02 - group.current.rotation.y) * 0.025;
    group.current.rotation.x += (-pointer.y * 0.025 - group.current.rotation.x) * 0.025;
  });
  return (
    <group ref={group} position={[0.15, -0.5, 0]}>
      <mesh position={[0, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#e7eeea" roughness={0.8} />
      </mesh>
      <gridHelper args={[11, 22, "#8baa9d", "#c6d5cd"]} position={[0, -1.23, 0]} />
      <Building position={[-1.35, 0.15, -0.75]} size={[1.65, 3.1, 1.35]} floors={8} columns={4} tone="#5a7d72" />
      <Building position={[0.25, 0.45, -0.15]} size={[1.85, 3.7, 1.45]} floors={10} columns={5} tone="#284845" />
      <Building position={[1.95, -0.05, -0.95]} size={[1.4, 2.65, 1.2]} floors={7} columns={4} tone="#8ca79a" />
      <mesh position={[0.25, -0.8, 0.55]}>
        <boxGeometry args={[4.25, 0.68, 1.3]} />
        <meshStandardMaterial color="#d9e3de" metalness={0.18} roughness={0.4} />
      </mesh>
      <mesh position={[0.25, -0.45, 1.22]}>
        <boxGeometry args={[4.18, 0.025, 0.025]} />
        <meshStandardMaterial color="#087f5b" emissive="#087f5b" emissiveIntensity={0.3} />
      </mesh>
      <Line points={[[-3.5, -1.2, 1.2], [3.4, -1.2, 1.2]]} color="#087f5b" lineWidth={1} transparent opacity={0.55} />
      <Float speed={reduced ? 0 : 0.7} rotationIntensity={reduced ? 0 : 0.12} floatIntensity={reduced ? 0 : 0.18}>
        <mesh position={[2.75, 1.7, 0.05]} rotation={[0.32, 0.4, 0.7]}>
          <octahedronGeometry args={[0.47, 0]} />
          <meshStandardMaterial color="#d6ff3f" wireframe metalness={0.25} roughness={0.3} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 0.45} rotationIntensity={reduced ? 0 : 0.1} floatIntensity={reduced ? 0 : 0.14}>
        <mesh position={[-2.8, 1.7, -0.15]} rotation={[0.2, 0.6, 0.25]}>
          <torusGeometry args={[0.34, 0.014, 8, 48]} />
          <meshStandardMaterial color="#087f5b" metalness={0.4} roughness={0.25} />
        </mesh>
      </Float>
    </group>
  );
}

function Fallback() {
  return <div className="scene-fallback" aria-hidden="true" />;
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { /* WebGL is optional; the CSS composition remains available. */ }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function ArchitectureScene() {
  const [useFallback, setUseFallback] = useState(false);
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 640px)");
    const update = () => setUseFallback(mobile.matches);
    update();
    mobile.addEventListener("change", update);
    return () => mobile.removeEventListener("change", update);
  }, []);
  if (useFallback) return <Fallback />;

  return (
    <SceneBoundary fallback={<Fallback />}>
      <div className="scene-mount" aria-hidden="true">
        <Canvas dpr={[1, 1.25]} camera={{ position: [0, 2.7, 9.4], fov: 36 }} gl={{ antialias: true, alpha: true }}>
          <color attach="background" args={["#f3f7f4"]} />
          <fog attach="fog" args={["#f3f7f4", 8, 20]} />
          <ambientLight intensity={1.35} />
          <directionalLight position={[4, 7, 5]} intensity={2.4} color="#fff8e6" />
          <directionalLight position={[-4, 3, -2]} intensity={1.1} color="#82bea3" />
          <District />
        </Canvas>
      </div>
    </SceneBoundary>
  );
}
