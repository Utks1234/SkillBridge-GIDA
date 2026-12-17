import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  RotateCw,
  Maximize2,
  Minimize2,
  Cpu,
  Zap,
  Layers,
  MousePointerClick,
  Sparkles,
  Activity
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

type CameraPreset = 'overview' | 'sector13' | 'bridge' | 'plastic' | 'sector15' | 'iti';
type ShiftMode = 'standard' | 'night' | 'surge';

interface HotspotData {
  id: CameraPreset;
  title: string;
  titleHi: string;
  sector: string;
  stats: string;
  description: string;
  descriptionHi: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  markerPos: [number, number, number];
  color: number;
}

const HOTSPOTS: HotspotData[] = [
  {
    id: 'sector13',
    title: 'GIDA Sector 13 · Gallantt Steel Hub',
    titleHi: 'गिडा सेक्टर 13 · गैलेंट स्टील हब',
    sector: 'Heavy Engineering Corridor',
    stats: '245 Open CNC Positions · 1,850 Active Workforce',
    description: 'Precision machining, continuous casting mills, and heavy steel fabrication workshops.',
    descriptionHi: 'प्रिसिजन मशीनिंग, कंटीन्यूअस कास्टिंग मिल और भारी स्टील निर्माण कार्यशालाएं।',
    cameraPos: [-22, 12, 16],
    targetPos: [-14, 2.5, 0],
    markerPos: [-14, 7, 0],
    color: 0xef4444
  },
  {
    id: 'bridge',
    title: 'SkillBridge GIDA (कौशल सेतु)',
    titleHi: 'कौशल सेतु गिडा (3D डिजिटल ब्रिज)',
    sector: 'Connecting Youth to Factories',
    stats: '648 Certified Placements · 38.4% Migration Reduction',
    description: 'AI-driven bridge linking Purvanchal ITI & Polytechnic youth directly to factory payrolls.',
    descriptionHi: 'पूर्वांचल के आईटीआई और पॉलिटेक्निक युवाओं को सीधे स्थानीय फैक्ट्रियों से जोड़ने वाला एआई सेतु।',
    cameraPos: [0, 12, 18],
    targetPos: [0, 3, 0],
    markerPos: [0, 5.5, 0],
    color: 0x10b981
  },
  {
    id: 'plastic',
    title: 'GIDA Sector 27 · Plastic Park',
    titleHi: 'गिडा सेक्टर 27 · प्लास्टिक पार्क',
    sector: 'Purvanchal Polymers & Tooling',
    stats: '190 Mold Technicians Needed · High Tonnage Molding',
    description: 'PET bottle preform molding, masterbatch compounding, and precision toolroom.',
    descriptionHi: 'पीईटी प्रीफॉर्म मोल्डिंग, मास्टरबैच कंपाउंडिंग और प्रिसिजन टूलरूम।',
    cameraPos: [24, 11, 8],
    targetPos: [14, 2.5, -4],
    markerPos: [14, 6.2, -4],
    color: 0x38bdf8
  },
  {
    id: 'sector15',
    title: 'GIDA Sector 15 · Transformers & Food',
    titleHi: 'गिडा सेक्टर 15 · ट्रांसफार्मर एवं फूड पार्क',
    sector: 'Ankur Transformers & Agro Units',
    stats: '165 PLC & Coil Tech Openings · Automated Substation',
    description: 'HV transformer winding, Delta PLC conveyor systems, and automated agro-processing lines.',
    descriptionHi: 'हाई-वोल्टेज ट्रांसफार्मर वाइंडिंग, डेल्टा पीएलसी कन्वेयर और स्वचालित एग्रो-प्रोसेसिंग।',
    cameraPos: [-18, 12, -20],
    targetPos: [-12, 2, -13],
    markerPos: [-12, 6, -13],
    color: 0xf59e0b
  },
  {
    id: 'iti',
    title: 'Govt ITI Chargawan & Sahjanwa',
    titleHi: 'राजकीय आईटीआई चरगांवा एवं सहजनवां',
    sector: 'Academic Training & Lab Hub',
    stats: '1,490 Students in 12-Week AI Roadmaps · 84.5% Placed',
    description: 'Centers of Excellence for Fanuc CNC milling, PLC automation, and plastic mold maintenance.',
    descriptionHi: 'फैनुक सीएनसी मिलिंग, पीएलसी स्वचालन और प्लास्टिक मोल्ड रखरखाव के उत्कृष्टता केंद्र।',
    cameraPos: [22, 11, 22],
    targetPos: [13, 2.5, 12],
    markerPos: [13, 7, 12],
    color: 0xa855f7
  }
];

export const GidaDigitalTwin3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { language } = useApp();

  const [activeHotspot, setActiveHotspot] = useState<HotspotData>(HOTSPOTS[0]);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [showParticles, setShowParticles] = useState<boolean>(true);
  const [showWireframeOverlay, setShowWireframeOverlay] = useState<boolean>(true);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [shiftMode, setShiftMode] = useState<ShiftMode>('standard');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Refs so animation loop can read live state without tearing down WebGL scene
  const isRotatingRef = useRef(isRotating);
  const showParticlesRef = useRef(showParticles);
  const showWireframeRef = useRef(showWireframeOverlay);
  const shiftModeRef = useRef<ShiftMode>(shiftMode);
  const desiredCamPosRef = useRef<THREE.Vector3 | null>(null);
  const desiredTargetRef = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    isRotatingRef.current = isRotating;
  }, [isRotating]);

  useEffect(() => {
    showParticlesRef.current = showParticles;
  }, [showParticles]);

  useEffect(() => {
    showWireframeRef.current = showWireframeOverlay;
  }, [showWireframeOverlay]);

  useEffect(() => {
    shiftModeRef.current = shiftMode;
  }, [shiftMode]);

  const selectPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    if (preset === 'overview') {
      desiredCamPosRef.current = new THREE.Vector3(26, 20, 28);
      desiredTargetRef.current = new THREE.Vector3(0, 2, 0);
      return;
    }
    const found = HOTSPOTS.find(h => h.id === preset);
    if (found) {
      setActiveHotspot(found);
      desiredCamPosRef.current = new THREE.Vector3(...found.cameraPos);
      desiredTargetRef.current = new THREE.Vector3(...found.targetPos);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b17);
    scene.fog = new THREE.FogExp2(0x060b17, 0.018);

    const width = container.clientWidth;
    const height = container.clientHeight || 440;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(26, 20, 28);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Interactive OrbitControls (drag to orbit, wheel to zoom, right-drag pan)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 10;
    controls.maxDistance = 65;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.set(0, 2, 0);

    // Stop camera fly-to if user manually grabs the scene
    const onControlStart = () => {
      desiredCamPosRef.current = null;
      desiredTargetRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x10b981, 2.4);
    dirLight.position.set(20, 40, 20);
    scene.add(dirLight);

    const blueLight = new THREE.PointLight(0x38bdf8, 3, 55);
    blueLight.position.set(16, 12, -8);
    scene.add(blueLight);

    const goldLight = new THREE.PointLight(0xf59e0b, 2.5, 45);
    goldLight.position.set(-14, 12, -14);
    scene.add(goldLight);

    // 3. Grid & Ground Plane
    const gridHelper = new THREE.GridHelper(68, 44, 0x10b981, 0x1e293b);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Ami River / Gorakhpur Industrial Water Corridor
    const riverGeo = new THREE.PlaneGeometry(13, 68);
    const riverMat = new THREE.MeshStandardMaterial({
      color: 0x0f2744,
      roughness: 0.1,
      metalness: 0.85,
      emissive: 0x051b33
    });
    const river = new THREE.Mesh(riverGeo, riverMat);
    river.rotation.x = -Math.PI / 2;
    river.position.set(0, 0.01, 0);
    scene.add(river);

    // Wireframe toggleable meshes collection
    const telemetryWireframes: THREE.Object3D[] = [];

    // 4. Sector 13 (Heavy Engineering & Gallantt Ispat) - Left Bank
    const groupSec13 = new THREE.Group();
    groupSec13.position.set(-14, 0, 0);

    const hall1Geo = new THREE.BoxGeometry(6.5, 4, 10.5);
    const hall1Mat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.3 });
    const hall1 = new THREE.Mesh(hall1Geo, hall1Mat);
    hall1.position.set(0, 2, 0);
    groupSec13.add(hall1);

    const roofGeo = new THREE.ConeGeometry(4, 2.2, 4);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x10b981, wireframe: true });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 5.1, 0);
    roof.rotation.y = Math.PI / 4;
    groupSec13.add(roof);
    telemetryWireframes.push(roof);

    for (let i = 0; i < 3; i++) {
      const chimneyGeo = new THREE.CylinderGeometry(0.42, 0.65, 8 + i * 2, 16);
      const chimneyMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8 });
      const chimney = new THREE.Mesh(chimneyGeo, chimneyMat);
      chimney.position.set(-4 + i * 1.6, (8 + i * 2) / 2, -4);
      groupSec13.add(chimney);

      const ringGeo = new THREE.TorusGeometry(0.68, 0.08, 8, 24);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(-4 + i * 1.6, 7 + i * 2, -4);
      ring.rotation.x = Math.PI / 2;
      groupSec13.add(ring);
    }
    // Animated Overhead Gantry Crane Beam in Sector 13
    const craneBeam = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.35, 0.6),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.25 })
    );
    craneBeam.position.set(0, 4.35, 0);
    groupSec13.add(craneBeam);
    scene.add(groupSec13);

    // 5. Sector 15 (Transformers & Food Park - Left Bank South/North)
    const groupSec15 = new THREE.Group();
    groupSec15.position.set(-12, 0, -13);

    const subStationGeo = new THREE.BoxGeometry(7, 3, 5.5);
    const subStationMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.25 });
    const subStation = new THREE.Mesh(subStationGeo, subStationMat);
    subStation.position.set(0, 1.5, 0);
    groupSec15.add(subStation);

    const subEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(subStationGeo),
      new THREE.LineBasicMaterial({ color: 0xf59e0b })
    );
    subEdges.position.copy(subStation.position);
    groupSec15.add(subEdges);
    telemetryWireframes.push(subEdges);

    // 3 Transformer Coils
    for (let i = -1; i <= 1; i++) {
      const coilGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.2, 16);
      const coilMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.2 });
      const coil = new THREE.Mesh(coilGeo, coilMat);
      coil.position.set(i * 2.1, 3.8, 0);
      groupSec15.add(coil);
    }

    // Rotating Substation Cooling Turbine
    const turbine = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.15, 0.45),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    turbine.position.set(0, 5.3, 0);
    groupSec15.add(turbine);
    scene.add(groupSec15);

    // 6. Central SkillBridge (Connecting Student Bank to Factory Bank)
    const bridgeGroup = new THREE.Group();
    const archCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-10, 0, 0),
      new THREE.Vector3(0, 8.5, 0),
      new THREE.Vector3(10, 0, 0)
    );
    const archPoints = archCurve.getPoints(44);
    const archGeo = new THREE.BufferGeometry().setFromPoints(archPoints);
    const archMat = new THREE.LineBasicMaterial({ color: 0x10b981 });
    const archLine1 = new THREE.Line(archGeo, archMat);
    archLine1.position.z = -1.6;
    const archLine2 = new THREE.Line(archGeo, archMat);
    archLine2.position.z = 1.6;
    bridgeGroup.add(archLine1, archLine2);

    const deckGeo = new THREE.BoxGeometry(20, 0.4, 3.5);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, emissive: 0x047857 });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.set(0, 2, 0);
    bridgeGroup.add(deck);

    for (let x = -8; x <= 8; x += 2) {
      const cableGeo = new THREE.CylinderGeometry(0.04, 0.04, 5, 8);
      const cableMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
      const cable1 = new THREE.Mesh(cableGeo, cableMat);
      cable1.position.set(x, 4, -1.6);
      const cable2 = new THREE.Mesh(cableGeo, cableMat);
      cable2.position.set(x, 4, 1.6);
      bridgeGroup.add(cable1, cable2);
    }
    scene.add(bridgeGroup);

    // 7. Sector 27 (Plastic Park & Toolroom) - Right Bank
    const groupSec27 = new THREE.Group();
    groupSec27.position.set(14, 0, -4);

    const domeGeo = new THREE.SphereGeometry(3.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const domeMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      wireframe: true,
      emissive: 0x0369a1
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    groupSec27.add(dome);
    telemetryWireframes.push(dome);

    const toolroomGeo = new THREE.BoxGeometry(8, 3.5, 6);
    const toolroomMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2, metalness: 0.5 });
    const toolroom = new THREE.Mesh(toolroomGeo, toolroomMat);
    toolroom.position.set(0, 1.75, 6);
    groupSec27.add(toolroom);

    const wireframe = new THREE.LineSegments(
      new THREE.EdgesGeometry(toolroomGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8 })
    );
    wireframe.position.copy(toolroom.position);
    groupSec27.add(wireframe);
    telemetryWireframes.push(wireframe);
    scene.add(groupSec27);

    // 8. Student Academic / ITI Hub (Chargawan & Sahjanwa)
    const itiGroup = new THREE.Group();
    itiGroup.position.set(13, 0, 12);
    const itiBuilding = new THREE.Mesh(
      new THREE.BoxGeometry(6, 4, 6),
      new THREE.MeshStandardMaterial({ color: 0x111c38, metalness: 0.4, roughness: 0.3 })
    );
    itiBuilding.position.set(0, 2, 0);
    itiGroup.add(itiBuilding);

    const cap = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.3, 0),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true })
    );
    cap.position.set(0, 5.8, 0);
    itiGroup.add(cap);
    scene.add(itiGroup);

    // 9. Glowing Data Particle Streams crossing the Bridge
    const particleCount = 240;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 38;
      particlePositions[i * 3 + 1] = 1 + Math.random() * 8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      particleSpeeds.push(0.08 + Math.random() * 0.14);
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.36,
      transparent: true,
      opacity: 0.85
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 10. Interactive Hotspot Markers with Raycasting UserData
    const hotspotMeshes: THREE.Mesh[] = [];
    HOTSPOTS.forEach(h => {
      const hGeo = new THREE.SphereGeometry(0.8, 16, 16);
      const hMat = new THREE.MeshBasicMaterial({ color: h.color, wireframe: true });
      const hMesh = new THREE.Mesh(hGeo, hMat);
      hMesh.position.set(...h.markerPos);
      hMesh.userData = { hotspot: h };
      scene.add(hMesh);
      hotspotMeshes.push(hMesh);

      // Inner solid core so raycasting hits cleanly
      const coreGeo = new THREE.SphereGeometry(0.35, 12, 12);
      const coreMat = new THREE.MeshBasicMaterial({ color: h.color });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      hMesh.add(coreMesh);
    });

    // Raycaster for clicking hotspots inside 3D canvas
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      // Ignore drag-to-orbit gestures
      const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moveDist > 6) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(hotspotMeshes, true);
      if (intersects.length > 0) {
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && !obj.userData?.hotspot) {
          obj = obj.parent;
        }
        const clickedHotspot = obj?.userData?.hotspot as HotspotData | undefined;
        if (clickedHotspot) {
          setActiveHotspot(clickedHotspot);
          setCameraPreset(clickedHotspot.id);
          desiredCamPosRef.current = new THREE.Vector3(...clickedHotspot.cameraPos);
          desiredTargetRef.current = new THREE.Vector3(...clickedHotspot.targetPos);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // 11. Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth preset fly-to interpolation
      if (desiredCamPosRef.current && desiredTargetRef.current) {
        camera.position.lerp(desiredCamPosRef.current, 0.06);
        controls.target.lerp(desiredTargetRef.current, 0.06);
        if (camera.position.distanceTo(desiredCamPosRef.current) < 0.25) {
          desiredCamPosRef.current = null;
          desiredTargetRef.current = null;
        }
      }

      controls.autoRotate = isRotatingRef.current && !desiredCamPosRef.current;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      // Rotate Hologram Cap, Polymer Dome, Cooling Turbine & Oscillate Crane
      const t = Date.now() * 0.002;
      cap.rotation.y += 0.025;
      dome.rotation.y += 0.004;
      turbine.rotation.y += shiftModeRef.current === 'surge' ? 0.14 : 0.06;
      craneBeam.position.z = Math.sin(t) * 3.8;

      // Dynamic Shift / Grid Lighting Mode
      if (shiftModeRef.current === 'night') {
        ambientLight.intensity = 0.45;
        dirLight.intensity = 1.4;
        blueLight.intensity = 4.5;
        goldLight.intensity = 4.2;
      } else if (shiftModeRef.current === 'surge') {
        ambientLight.intensity = 1.0;
        dirLight.intensity = 3.1;
        blueLight.intensity = 5.0;
        goldLight.intensity = 4.0;
      } else {
        ambientLight.intensity = 0.85;
        dirLight.intensity = 2.4;
        blueLight.intensity = 3.0;
        goldLight.intensity = 2.5;
      }

      // Toggle layers dynamically
      particles.visible = showParticlesRef.current;
      telemetryWireframes.forEach(w => {
        w.visible = showWireframeRef.current;
      });

      // Animate bridge data particles
      if (particles.visible) {
        const speedMul = shiftModeRef.current === 'surge' ? 1.8 : 1.0;
        const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let x = posAttr.getX(i);
          x += particleSpeeds[i] * speedMul;
          if (x > 19) x = -19;
          posAttr.setX(i, x);
        }
        posAttr.needsUpdate = true;
      }

      // Pulse Hotspots
      const scale = 1 + Math.sin(Date.now() * 0.005) * 0.22;
      hotspotMeshes.forEach(m => m.scale.set(scale, scale, scale));

      renderer.render(scene, camera);
    };

    animate();

    // 12. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.dispose();
      if (container) container.innerHTML = '';
    };
  }, []);

  return (
    <div
      className={`relative bg-navy-950 border border-navy-700/80 rounded-3xl overflow-hidden shadow-2xl transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none' : 'h-[450px] sm:h-[500px]'
      }`}
    >
      {/* 3D WebGL Canvas Viewport */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Overlay: Title & Controls */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
        <div className="bg-navy-900/90 backdrop-blur-md border border-navy-700 px-3.5 py-2 rounded-2xl shadow-xl pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-extrabold text-white text-xs sm:text-sm tracking-wide flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-emerald-400" />
              GIDA 3D Digital Twin · Gorakhpur Industrial Corridor
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Interactive WebGL
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
            <MousePointerClick className="w-3 h-3 text-emerald-400" />
            <span>
              {language === 'hi'
                ? 'माउस से घुमाएं, स्क्रॉल से ज़ूम करें या किसी चमकते 3D हॉटस्पॉट पर क्लिक करें।'
                : 'Drag to orbit, scroll to zoom, or click any glowing 3D hotspot sphere to inspect.'}
            </span>
          </p>
        </div>

        {/* Layer & Camera Controls Overlay */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={() =>
              setShiftMode(prev =>
                prev === 'standard' ? 'night' : prev === 'night' ? 'surge' : 'standard'
              )
            }
            className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-bold backdrop-blur-md border transition ${
              shiftMode === 'surge'
                ? 'bg-amber-600/90 text-white border-amber-400'
                : shiftMode === 'night'
                  ? 'bg-indigo-600/90 text-white border-indigo-400'
                  : 'bg-navy-900/90 text-slate-300 border-navy-700 hover:text-white'
            }`}
            title="Cycle 3D Workshift & Grid Mode (Day / Night Shift / Surge)"
          >
            <Zap className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {shiftMode === 'standard' ? 'Day Shift' : shiftMode === 'night' ? 'Night Shift' : '142MW Surge'}
            </span>
          </button>

          <button
            onClick={() => setShowParticles(!showParticles)}
            className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-bold backdrop-blur-md border transition ${
              showParticles
                ? 'bg-teal-600/85 text-white border-teal-400'
                : 'bg-navy-900/90 text-slate-400 border-navy-700 hover:text-white'
            }`}
            title="Toggle Talent Flow Particles"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Talent Flow</span>
          </button>

          <button
            onClick={() => setShowWireframeOverlay(!showWireframeOverlay)}
            className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-bold backdrop-blur-md border transition ${
              showWireframeOverlay
                ? 'bg-blue-600/85 text-white border-blue-400'
                : 'bg-navy-900/90 text-slate-400 border-navy-700 hover:text-white'
            }`}
            title="Toggle CAD Telemetry Wireframes"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline">CAD Grid</span>
          </button>

          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`p-2 rounded-xl text-xs font-semibold backdrop-blur-md border transition ${
              isRotating
                ? 'bg-emerald-600/90 text-white border-emerald-400 shadow-md shadow-emerald-950/40'
                : 'bg-navy-900/90 text-slate-300 border-navy-700 hover:bg-navy-800'
            }`}
            title="Toggle Auto-Orbit Rotation"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-navy-900/90 hover:bg-navy-800 text-slate-300 border border-navy-700 backdrop-blur-md"
            title="Toggle Fullscreen 3D Exploration"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Preset Camera Navigation Buttons */}
      <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xl flex flex-wrap items-center gap-1.5 pointer-events-auto">
        {[
          { id: 'overview', label: 'Overview', labelHi: 'सम्पूर्ण' },
          { id: 'sector13', label: 'Sec 13 (Steel)', labelHi: 'सेक्टर 13 (स्टील)' },
          { id: 'bridge', label: 'SkillBridge', labelHi: 'कौशल सेतु' },
          { id: 'plastic', label: 'Sec 27 (Plastic)', labelHi: 'सेक्टर 27 (प्लास्टिक)' },
          { id: 'sector15', label: 'Sec 15 (Power)', labelHi: 'सेक्टर 15 (पावर)' },
          { id: 'iti', label: 'Govt ITI Hub', labelHi: 'आईटीआई केंद्र' }
        ].map(preset => (
          <button
            key={preset.id}
            onClick={() => selectPreset(preset.id as CameraPreset)}
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold backdrop-blur-md border transition ${
              cameraPreset === preset.id
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/40'
                : 'bg-navy-900/85 text-slate-300 border-navy-700 hover:bg-navy-800'
            }`}
          >
            {language === 'hi' ? preset.labelHi : preset.label}
          </button>
        ))}
      </div>

      {/* Interactive 3D Telemetry Card (Bottom Right) */}
      {activeHotspot && (
        <div className="hidden sm:block absolute bottom-4 right-4 max-w-sm bg-navy-900/95 backdrop-blur-md border border-emerald-500/40 p-4 rounded-2xl shadow-2xl pointer-events-auto space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              {activeHotspot.sector}
            </span>
            <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950 text-emerald-300 border border-emerald-600/30 flex items-center gap-1">
              <Activity className="w-2.5 h-2.5" />
              Live 3D Node
            </span>
          </div>

          <h4 className="text-sm font-bold text-white">
            {language === 'hi' ? activeHotspot.titleHi : activeHotspot.title}
          </h4>
          <p className="text-xs text-emerald-300 font-semibold">{activeHotspot.stats}</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {language === 'hi' ? activeHotspot.descriptionHi : activeHotspot.description}
          </p>
        </div>
      )}
    </div>
  );
};
