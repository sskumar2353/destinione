import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MERCH_COLORS } from '../../data/merchData';
import { buildCushionMesh } from './models3d/buildCushionMesh';
import { buildPenMesh } from './models3d/buildPenMesh';
import { buildTShirtMesh } from './models3d/buildTShirtMesh';
import { buildWalletMesh } from './models3d/buildWalletMesh';
import { drawDecalCanvas } from './models3d/drawProductTexture';

function getCameraPresetForPlacement(placement) {
  const p = (placement || '').toLowerCase();
  if (p.includes('right arm')) return [2.55, 0.25, 1.35];
  if (p.includes('full back') || p.includes('back')) return [0, 0.15, -2.85];
  return [0, 0.15, 2.85];
}

export function Merch3DViewer({
  shape,
  colorId,
  customText,
  fontStyleId,
  textColorId,
  placement,
  offsetX,
  offsetY,
  textScale,
  rotationDeg,
}) {
  const mountRef = useRef(null);
  const [autoSpin, setAutoSpin] = useState(false);

  const sceneRefs = useRef({
    controls: null,
    camera: null,
    targetCamPos: null,
    frontCanvas: null,
    sleeveCanvas: null,
    backCanvas: null,
    frontTex: null,
    sleeveTex: null,
    backTex: null,
    fabricMat: null,
    trimMat: null,
    autoSpin: false,
  });

  useEffect(() => {
    sceneRefs.current.autoSpin = autoSpin;
  }, [autoSpin]);

  // Build 3D model when product shape changes
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const initialPreset = getCameraPresetForPlacement(placement);
    camera.position.set(initialPreset[0], initialPreset[1], initialPreset[2]);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.rotateSpeed = 0.8;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.82;

    const resize = () => {
      const w = Math.max(240, container.clientWidth || 360);
      const h = Math.max(240, container.clientHeight || 340);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    scene.add(new THREE.AmbientLight(0xfff6ec, 1.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xfde6c4, 0.65);
    fillLight.position.set(-4, -1, -3);
    scene.add(fillLight);

    const frontCanvas = document.createElement('canvas');
    const sleeveCanvas = document.createElement('canvas');
    const backCanvas = document.createElement('canvas');

    const frontTex = new THREE.CanvasTexture(frontCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    const sleeveTex = new THREE.CanvasTexture(sleeveCanvas);
    sleeveTex.colorSpace = THREE.SRGBColorSpace;
    const backTex = new THREE.CanvasTexture(backCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;

    const baseColor = MERCH_COLORS.find((c) => c.id === colorId) || MERCH_COLORS[0];

    let built;
    if (shape === 'tshirt') {
      built = buildTShirtMesh(baseColor.hex, frontTex, sleeveTex, backTex);
    } else if (shape === 'wallet') {
      built = buildWalletMesh(baseColor.hex, frontTex, backTex);
    } else if (shape === 'pen') {
      built = buildPenMesh(baseColor.hex, frontTex);
    } else {
      built = buildCushionMesh(baseColor.hex, frontTex, backTex);
    }

    scene.add(built.group);

    sceneRefs.current.controls = controls;
    sceneRefs.current.camera = camera;
    sceneRefs.current.frontCanvas = frontCanvas;
    sceneRefs.current.sleeveCanvas = sleeveCanvas;
    sceneRefs.current.backCanvas = backCanvas;
    sceneRefs.current.frontTex = frontTex;
    sceneRefs.current.sleeveTex = sleeveTex;
    sceneRefs.current.backTex = backTex;
    sceneRefs.current.fabricMat = built.fabricMat;
    sceneRefs.current.trimMat = built.trimMat || null;

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(container);

    let rafId = 0;
    const animate = () => {
      const refs = sceneRefs.current;
      if (refs.targetCamPos) {
        camera.position.lerp(refs.targetCamPos, 0.14);
        if (camera.position.distanceTo(refs.targetCamPos) < 0.03) {
          camera.position.copy(refs.targetCamPos);
          refs.targetCamPos = null;
        }
      }
      controls.autoRotate = refs.autoSpin;
      controls.autoRotateSpeed = 1.6;
      controls.update();
      keyLight.position.copy(camera.position).add(new THREE.Vector3(1.5, 2.2, 1.5));
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      controls.dispose();
      built.group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      frontTex.dispose();
      sleeveTex.dispose();
      backTex.dispose();
      renderer.dispose();
    };
    // Reconstruct 3D geometry only when product shape changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shape]);

  // Update textures & materials live whenever Canva controls or color change
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs.frontCanvas || !refs.frontTex) return;

    const baseColor = MERCH_COLORS.find((c) => c.id === colorId) || MERCH_COLORS[0];
    if (refs.fabricMat) {
      refs.fabricMat.color.set(baseColor.hex);
    }
    if (refs.trimMat) {
      refs.trimMat.color.set(baseColor.hex).offsetHSL(0, 0, -0.05);
    }

    const p = (placement || '').toLowerCase();
    const isArm = p.includes('right arm');
    const isBack = p.includes('full back') || p.includes('back');

    const drawAll = () => {
      const cfg = {
        text: customText,
        fontStyleId,
        colorId,
        textColorId,
        placement,
        offsetX,
        offsetY,
        textScale,
        rotationDeg,
        guideBox: true,
      };

      const ctxFront = refs.frontCanvas.getContext('2d');
      const ctxSleeve = refs.sleeveCanvas.getContext('2d');
      const ctxBack = refs.backCanvas.getContext('2d');
      ctxFront?.clearRect(0, 0, 512, 512);
      ctxSleeve?.clearRect(0, 0, 512, 512);
      ctxBack?.clearRect(0, 0, 512, 512);

      if (isArm) {
        drawDecalCanvas(refs.sleeveCanvas, cfg);
      } else if (isBack) {
        drawDecalCanvas(refs.backCanvas, cfg);
      } else {
        drawDecalCanvas(refs.frontCanvas, cfg);
      }

      refs.frontTex.needsUpdate = true;
      refs.sleeveTex.needsUpdate = true;
      refs.backTex.needsUpdate = true;
    };

    drawAll();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawAll).catch(() => {});
    }
  }, [
    shape,
    colorId,
    customText,
    fontStyleId,
    textColorId,
    placement,
    offsetX,
    offsetY,
    textScale,
    rotationDeg,
  ]);

  // Smoothly turn 3D camera toward the selected placement side
  useEffect(() => {
    const preset = getCameraPresetForPlacement(placement);
    sceneRefs.current.targetCamPos = new THREE.Vector3(preset[0], preset[1], preset[2]);
  }, [placement]);

  const jumpView = (coords) => {
    sceneRefs.current.targetCamPos = new THREE.Vector3(coords[0], coords[1], coords[2]);
  };

  return (
    <motion.div
      layout
      className="relative flex flex-col overflow-hidden rounded-2xl border border-[#E6DCCF] bg-[#F5EFE6]"
    >
      <div className="flex items-center justify-between border-b border-[#E6DCCF] bg-white/80 px-4 py-2.5">
        <span className="font-mono text-[10px] font-medium tracking-wider text-[#6E6058] uppercase">
          3D Interactive Studio · Drag to Rotate 360°
        </span>
        <span className="rounded-full bg-[#E05A33]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C54823]">
          {placement}
        </span>
      </div>

      <div
        ref={mountRef}
        aria-label="Interactive 3D product customiser preview"
        className="h-72 w-full cursor-grab active:cursor-grabbing sm:h-84"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DCCF] bg-white/85 px-3 py-2.5">
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => jumpView([0, 0.15, 2.85])}
            className="rounded-full border border-[#E6DCCF] bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#1C1512] hover:border-[#E05A33] hover:text-[#E05A33]"
          >
            Front
          </button>
          <button
            type="button"
            onClick={() => jumpView([2.55, 0.25, 1.35])}
            className="rounded-full border border-[#E6DCCF] bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#1C1512] hover:border-[#E05A33] hover:text-[#E05A33]"
          >
            Side
          </button>
          <button
            type="button"
            onClick={() => jumpView([0, 0.15, -2.85])}
            className="rounded-full border border-[#E6DCCF] bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#1C1512] hover:border-[#E05A33] hover:text-[#E05A33]"
          >
            Back
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className="inline-flex items-center gap-1 rounded-full border border-[#E6DCCF] bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#1C1512] hover:border-[#E05A33]"
          >
            {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoSpin ? 'Pause' : 'Spin'}</span>
          </button>
          <button
            type="button"
            onClick={() => jumpView(getCameraPresetForPlacement(placement))}
            aria-label="Reset 3D view"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E6DCCF] bg-white text-[#6E6058] hover:border-[#1C1512] hover:text-[#1C1512]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
