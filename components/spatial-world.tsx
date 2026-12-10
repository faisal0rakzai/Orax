"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

type Props = { onSelectAction: (key: string) => void; active: string | null };
type HotspotKey = "DEVELOP" | "ENGINEER" | "BUILD";

const FALLBACK = "/images/concept-tower.jpg";

function createArchitecture(scene: THREE.Scene) {
  const world = new THREE.Group();
  scene.add(world);
  const mat = (color: string, roughness = 0.78, metalness = 0.02) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const onyx = mat("#172B2A", 0.48, 0.16);
  const pale = mat("#E8ECE7", 0.9);
  const stone = mat("#C7CEC8", 0.82);
  const glass = new THREE.MeshStandardMaterial({ color: "#6F9991", roughness: 0.22, metalness: 0.35, transparent: true, opacity: 0.9 });
  const emerald = mat("#087F5B", 0.6, 0.12);
  const lime = new THREE.MeshStandardMaterial({ color: "#D6FF3F", roughness: 0.38, emissive: "#B4D82B", emissiveIntensity: 0.13 });
  const ground = new THREE.Mesh(new THREE.BoxGeometry(18, 0.32, 13), mat("#E4E8E2", 0.98));
  ground.position.set(0, -0.12, 0);
  ground.receiveShadow = true;
  world.add(ground);

  const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number, parent = world, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // A quiet urban grid, plaza and fine transport lines ground the development.
  box(14, 0.025, 0.72, mat("#B9C1BA", 0.95), 0, 0.055, 4.5, world, false);
  box(0.48, 0.03, 11, mat("#BAC2BB", 0.95), -6.1, 0.06, 0, world, false);
  box(0.05, 0.018, 11, pale, -6.1, 0.083, 0, world, false);
  for (let i = -5; i <= 5; i += 1) box(0.18, 0.012, 0.06, pale, i * 0.74, 0.075, 4.5, world, false);
  box(4.2, 0.055, 3.8, pale, -2.7, 0.07, 1.45, world, false);
  box(3.0, 0.045, 2.4, mat("#B6CEC4", 0.32), 2.55, 0.08, 2.0, world, false);
  box(2.35, 0.075, 1.2, emerald, 2.55, 0.11, 2.0, world, false);
  // Narrow raised walkways tie the plaza back to the street edge.
  box(0.1, 0.08, 3.2, stone, -0.3, 0.11, 2.45, world, false);
  box(2.9, 0.08, 0.1, stone, -2.0, 0.11, 0.35, world, false);

  function tower(x: number, z: number, width: number, depth: number, floors: number, floorH: number, tier: number) {
    const group = new THREE.Group();
    group.position.x = x;
    group.position.z = z;
    world.add(group);
    const podiumW = width * 1.24;
    box(podiumW, 0.42, depth * 1.2, stone, 0, 0.27, 0, group);
    const towerCore = new THREE.Group();
    group.add(towerCore);
    for (let i = 0; i < floors; i += 1) {
      const taper = 1 - i * 0.017;
      const w = width * taper;
      const d = depth * taper;
      const y = 0.49 + floorH * (i + 0.5);
      const edge = i % 3 === 0 ? pale : (tier % 2 ? stone : onyx);
      box(w, floorH * 0.8, d, edge, 0, y, 0, towerCore, true);
      box(w * 0.91, floorH * 0.36, d + 0.022, glass, 0, y - floorH * 0.06, 0, towerCore, false);
      box(w + 0.12, 0.08, d + 0.12, pale, 0, y + floorH * 0.42, 0, towerCore, true);
      // Deep vertical fins give the glazing an architectural rhythm.
      for (let fin = -1; fin <= 1; fin += 1) {
        box(0.055, floorH * 0.74, 0.065, onyx, fin * w * 0.32, y, -d / 2 - 0.045, towerCore, false);
      }
      box(w * 0.035, floorH * 0.76, d + 0.08, emerald, -w * 0.43, y, 0, towerCore, false);
    }
    box(width * 0.64, 0.13, depth * 0.7, onyx, 0, 0.5 + floors * floorH, 0, towerCore, true);
    if (tier === 1) {
      // A slim crown and asymmetric overhang make the central landmark distinct.
      box(width * 0.08, 1.1, 0.08, emerald, -width * 0.24, 0.6 + floors * floorH + 0.58, 0, towerCore, false);
      box(width * 0.7, 0.06, depth * 0.78, lime, 0.11, 0.51 + floors * floorH, -0.02, towerCore, false);
    }
    return group;
  }

  tower(-0.1, -0.15, 2.05, 1.56, 11, 0.39, 1);
  tower(-3.05, -0.05, 1.35, 1.42, 7, 0.34, 2);
  tower(3.08, -0.42, 1.55, 1.36, 8, 0.36, 3);
  tower(0.85, 2.18, 1.46, 1.24, 4, 0.3, 2);
  tower(-3.25, 2.1, 1.08, 1.05, 3, 0.3, 3);

  // Low civic pavilions stitch the residential and commercial edges together.
  const pavilion = (x: number, z: number, w: number, d: number, height: number) => {
    box(w, height, d, pale, x, 0.3 + height / 2, z);
    box(w * 0.94, height * 0.38, d + 0.04, glass, x, 0.3 + height * 0.49, z - 0.015, world, false);
    box(w * 1.06, 0.12, d * 1.08, onyx, x, 0.3 + height, z, world, false);
  };
  pavilion(-1.75, 2.15, 1.65, 1.1, 0.64);
  pavilion(2.15, 0.12, 1.42, 0.92, 0.58);
  pavilion(0.18, 3.3, 1.1, 0.84, 0.56);

  // Landscape beds and young trees; deterministic layout keeps every visit stable.
  const trunkMat = mat("#6D7168", 0.94);
  const leafMat = new THREE.MeshStandardMaterial({ color: "#718E7E", roughness: 0.88 });
  const bedMat = mat("#B8C9B7", 0.95);
  const plantPositions: [number, number][] = [
    [-5.1, -2.3], [-4.45, -2.7], [-4.7, 1.4], [-4.1, 3.1], [-2.35, -2.3], [-1.9, -2.9],
    [1.6, -2.65], [2.25, -2.85], [4.45, -2.15], [4.85, -1.45], [4.35, 1.3], [3.75, 3.2],
    [1.3, 3.75], [-0.45, 3.8], [-3.35, 3.7], [5.0, 2.85], [-5.3, 0.3], [0.0, -3.8],
  ];
  for (const [x, z] of plantPositions) {
    box(0.56, 0.1, 0.56, bedMat, x, 0.12, z, world, false);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.08, 0.54, 7), trunkMat);
    trunk.position.set(x, 0.45, z);
    trunk.castShadow = true;
    world.add(trunk);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), leafMat);
    crown.position.set(x, 0.86, z);
    crown.castShadow = true;
    world.add(crown);
  }

  // Quiet site lighting as slender onyx markers; no animated glow or game-like effects.
  for (const [x, z] of [[-4.7, 0.0], [4.55, 0.15], [-0.8, 3.65], [3.9, -2.5]] as const) {
    box(0.045, 0.6, 0.045, onyx, x, 0.4, z, world, false);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), lime);
    cap.position.set(x, 0.74, z);
    world.add(cap);
  }

  const hotspots: { key: HotspotKey; point: THREE.Vector3; object: THREE.Group }[] = [];
  const addHotspot = (key: HotspotKey, point: THREE.Vector3) => {
    const marker = new THREE.Group();
    marker.position.copy(point);
    marker.userData.hotspot = key;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 32), emerald);
    ring.rotation.x = Math.PI / 2;
    ring.userData.hotspot = key;
    marker.add(ring);
    const centre = new THREE.Mesh(new THREE.SphereGeometry(0.078, 14, 12), lime);
    centre.userData.hotspot = key;
    centre.position.y = 0.025;
    marker.add(centre);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 8), emerald);
    stem.position.y = -0.19;
    stem.userData.hotspot = key;
    marker.add(stem);
    world.add(marker);
    hotspots.push({ key, point, object: marker });
  };
  addHotspot("DEVELOP", new THREE.Vector3(-3.05, 3.35, -0.05));
  addHotspot("ENGINEER", new THREE.Vector3(-0.1, 5.45, -0.15));
  addHotspot("BUILD", new THREE.Vector3(3.08, 3.75, -0.42));

  return { world, hotspots };
}

export default function SpatialWorld({ onSelectAction, active }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onSelectRef = useRef(onSelectAction);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const selected = useRef(active);
  useEffect(() => { onSelectRef.current = onSelectAction; }, [onSelectAction]);
  useEffect(() => { selected.current = active; }, [active]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      if (!window.WebGLRenderingContext) throw new Error("WebGL is not available");
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
    } catch {
      setFallback(true);
      return;
    }

    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 600 ? 1.15 : 1.55));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.13;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#F3F5F0");
    let compactFrame = width < 600;
    const desktopFinal = new THREE.Vector3(10.8, 8.4, 12.4);
    const mobileFinal = new THREE.Vector3(14.6, 11.3, 16.7);
    const finalPosition = compactFrame ? mobileFinal : desktopFinal;
    const startPosition = compactFrame ? new THREE.Vector3(16.1, 12.6, 18.4) : new THREE.Vector3(13.8, 11.6, 16.5);
    const camera = new THREE.PerspectiveCamera(compactFrame ? 42 : 34, width / height, 0.1, 100);
    camera.position.copy(startPosition);
    const ambient = new THREE.HemisphereLight("#FFFFFF", "#9CA89E", 2.1);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight("#FFF8E9", 3.1);
    sun.position.set(-5, 12, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -11;
    sun.shadow.camera.right = 11;
    sun.shadow.camera.top = 11;
    sun.shadow.camera.bottom = -11;
    scene.add(sun);
    const fill = new THREE.DirectionalLight("#D7E9DF", 0.85);
    fill.position.set(8, 7, -8);
    scene.add(fill);
    const { world, hotspots } = createArchitecture(scene);
    const controls = new OrbitControls(camera, canvas);
    controls.target.set(0, 2.25, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 8;
    controls.maxDistance = 30;
    controls.minPolarAngle = 0.7;
    controls.maxPolarAngle = 1.42;
    controls.enablePan = false;
    controls.zoomSpeed = 0.55;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const introStarted = performance.now();
    let intro = !reducedMotion;
    if (reducedMotion) camera.position.copy(finalPosition);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerX = 0;
    let pointerY = 0;
    let targetRotation = 0;
    let frame = 0;
    let fpsFrames = 0;
    let fpsStart = performance.now();
    let lowQualityAdjusted = false;
    let previousTime = performance.now();
    const pickable = hotspots.flatMap((item) => item.object.children);
    const handlePointer = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(pickable, false)[0];
      canvas.style.cursor = hit ? "pointer" : "grab";
      if (hit) {
        const key = hit.object.userData.hotspot as HotspotKey | undefined;
        if (key) onSelectRef.current(key);
      }
    };
    const handleMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (Math.abs(event.movementX) > 1 || Math.abs(event.movementY) > 1) intro = false;
    };
    const resizeObserver = new ResizeObserver(() => {
      if (!host.clientWidth || !host.clientHeight) return;
      const nextCompactFrame = host.clientWidth < 600;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.fov = nextCompactFrame ? 42 : 34;
      camera.updateProjectionMatrix();
      if (nextCompactFrame !== compactFrame) {
        compactFrame = nextCompactFrame;
        intro = false;
        camera.position.copy(compactFrame ? mobileFinal : desktopFinal);
        controls.target.set(0, 2.25, 0);
        controls.update();
      }
      renderer.setSize(host.clientWidth, host.clientHeight, false);
    });
    resizeObserver.observe(host);
    canvas.addEventListener("click", handlePointer);
    canvas.addEventListener("pointermove", handleMove);
    let stoppedForPerformance = false;
    const animate = (now: number) => {
      if (stoppedForPerformance) return;
      frame = requestAnimationFrame(animate);
      fpsFrames += 1;
      const elapsed = now - fpsStart;
      if (elapsed > 4200) {
        const fps = fpsFrames / (elapsed / 1000);
        if (fps < 17) {
          stoppedForPerformance = true;
          cancelAnimationFrame(frame);
          setFallback(true);
          return;
        }
        if (fps < 28 && !lowQualityAdjusted) {
          lowQualityAdjusted = true;
          renderer.setPixelRatio(0.9);
          renderer.shadowMap.enabled = false;
        }
        fpsFrames = 0;
        fpsStart = now;
      }
      const delta = Math.min(0.06, (now - previousTime) / 1000);
      previousTime = now;
      if (intro) {
        const t = Math.min(1, (now - introStarted) / 2400);
        const ease = 1 - Math.pow(1 - t, 3);
        camera.position.lerpVectors(startPosition, finalPosition, ease);
        if (t >= 1) intro = false;
      } else {
        targetRotation = pointerX * 0.035;
        world.rotation.y += (targetRotation - world.rotation.y) * Math.min(1, delta * 1.2);
      }
      for (const item of hotspots) {
        const pulse = 1 + Math.sin(now * 0.0016 + item.point.x) * 0.035;
        item.object.scale.setScalar(selected.current === item.key ? 1.24 : pulse);
      }
      controls.update();
      renderer.render(scene, camera);
      if (!ready) setReady(true);
    };
    frame = requestAnimationFrame(animate);
    const stopIntro = () => { intro = false; };
    controls.addEventListener("start", stopIntro);

    return () => {
      stoppedForPerformance = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      controls.removeEventListener("start", stopIntro);
      controls.dispose();
      canvas.removeEventListener("click", handlePointer);
      canvas.removeEventListener("pointermove", handleMove);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [resetSignal]);

  return (
    <div className="spatial-world" ref={hostRef}>
      <canvas ref={canvasRef} className={`world-canvas ${fallback ? "canvas-hidden" : ""}`} aria-hidden="true" />
      {(fallback || !ready) && <img className={`world-fallback ${ready && !fallback ? "fallback-hidden" : ""}`} src={FALLBACK} alt="Illustrative concept visualization of an ORAX mixed-use development with sculptural towers, landscaped public space and infrastructure." />}
      <div className="world-loading" aria-live="polite" aria-atomic="true">
        {fallback ? <span>STATIC CONCEPT VIEW</span> : !ready ? <span><i /> PREPARING THE SPATIAL WORLD</span> : null}
      </div>
      <div className="world-label world-label-left" aria-hidden="true"><span>01 / 03</span><span>DEVELOPMENT</span></div>
      <div className="world-compass" aria-hidden="true"><span>N</span><i /></div>
      <button className="reset-view" onClick={() => { setFallback(false); setReady(false); setResetSignal((value) => value + 1); }} aria-label="Reset view to the opening camera">Reset view <span aria-hidden="true">⟳</span></button>
    </div>
  );
}
