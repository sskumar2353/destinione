import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { geoContains } from 'd3-geo';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { feature, mesh } from 'topojson-client';
import countriesAtlas from 'world-atlas/countries-110m.json';
import { MOTION_EASE, STANDARD_TRANSITION } from '../lib/motion';

function latLonToVec3(lonDeg, latDeg, radius) {
  const lonRad = (lonDeg * Math.PI) / 180;
  const latRad = (latDeg * Math.PI) / 180;
  const x = radius * Math.cos(latRad) * Math.cos(lonRad);
  const y = radius * Math.sin(latRad);
  const z = -radius * Math.cos(latRad) * Math.sin(lonRad);
  return [x, y, z];
}

function buildLineGeometryFromRings(rings, radius) {
  const positions = [];
  for (let r = 0; r < rings.length; r += 1) {
    const ring = rings[r];
    for (let i = 0; i < ring.length - 1; i += 1) {
      const [lon1, lat1] = ring[i];
      const [lon2, lat2] = ring[i + 1];
      const [x1, y1, z1] = latLonToVec3(lon1, lat1, radius);
      const [x2, y2, z2] = latLonToVec3(lon2, lat2, radius);
      positions.push(x1, y1, z1, x2, y2, z2);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geom;
}

function extractFeatureRings(geoFeature) {
  const { type, coordinates } = geoFeature.geometry;
  if (type === 'Polygon') return coordinates;
  if (type === 'MultiPolygon') return coordinates.flat();
  return [];
}

const COUNTRY_FEATURES = feature(countriesAtlas, countriesAtlas.objects.countries).features;
const COUNTRY_MESH_RINGS = mesh(countriesAtlas, countriesAtlas.objects.countries).coordinates;

const EQUATOR_PHI = Math.PI / 2;
const INITIAL_CAM_POS = latLonToVec3(60, 0, 3.18);

export function HeroGlobe() {
  const mountRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [hoveredCountry, setHoveredCountry] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [autoSpin, setAutoSpin] = useState(!shouldReduceMotion);

  const stateRef = useRef({
    hovering: false,
    dragging: false,
    lastX: 0,
    lastY: 0,
    autoSpin: !shouldReduceMotion,
    spinDir: 0, // -1 = west, +1 = east (when hovering/holding arrow buttons)
    ndcX: 0,
    ndcY: 0,
    needsRaycast: false,
    lastCountryId: null,
    controls: null,
    resetRequested: false,
  });

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin && !shouldReduceMotion;
  }, [autoSpin, shouldReduceMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(INITIAL_CAM_POS[0], INITIAL_CAM_POS[1], INITIAL_CAM_POS[2]);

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
    controls.dampingFactor = 0.07;
    controls.rotateSpeed = 0.72;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.84;
    controls.autoRotate = !shouldReduceMotion;
    controls.autoRotateSpeed = 0.65;
    stateRef.current.controls = controls;

    const resize = () => {
      const size = Math.max(240, container.clientWidth || 400);
      renderer.setSize(size, size, false);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };
    resize();

    // Camera-attached lighting so every hemisphere stays well lit when rotated
    scene.add(new THREE.AmbientLight(0xd8f0f6, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 1.45);
    scene.add(sun);
    const rimLight = new THREE.DirectionalLight(0x22d3ee, 0.5);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const textureLoader = new THREE.TextureLoader();
    const dayTex = textureLoader.load('/earth-blue-marble.jpg');
    dayTex.colorSpace = THREE.SRGBColorSpace;
    const bumpTex = textureLoader.load('/earth-topology.png');

    const earthGeom = new THREE.SphereGeometry(1, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: dayTex,
      bumpMap: bumpTex,
      bumpScale: 0.018,
      specular: new THREE.Color(0x164e63),
      shininess: 14,
    });
    const earthMesh = new THREE.Mesh(earthGeom, earthMat);
    globeGroup.add(earthMesh);

    // Every country's border clearly drawn across the globe
    const allBordersGeom = buildLineGeometryFromRings(COUNTRY_MESH_RINGS, 1.004);
    const allBordersMat = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.75,
    });
    globeGroup.add(new THREE.LineSegments(allBordersGeom, allBordersMat));

    // Highlighted border for hovered country
    let activeBorderGroup = null;
    const highlightMat = new THREE.LineBasicMaterial({
      color: 0xa3ff12,
      transparent: true,
      opacity: 1,
    });

    const atmosGeom = new THREE.SphereGeometry(1.032, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmosGeom, atmosMat));

    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    const localPoint = new THREE.Vector3();
    const sunOffset = new THREE.Vector3(2.2, 1.6, 1.8);
    const defaultTargetPos = new THREE.Vector3(
      INITIAL_CAM_POS[0],
      INITIAL_CAM_POS[1],
      INITIAL_CAM_POS[2]
    );

    const clearHoveredBorder = () => {
      if (activeBorderGroup) {
        globeGroup.remove(activeBorderGroup);
        activeBorderGroup.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
        });
        activeBorderGroup = null;
      }
    };

    const updateHoveredCountry = () => {
      const st = stateRef.current;
      pointerVec.set(st.ndcX, st.ndcY);
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObject(earthMesh, false);

      if (!hits.length) {
        if (st.lastCountryId !== null) {
          st.lastCountryId = null;
          setHoveredCountry(null);
          clearHoveredBorder();
        }
        return;
      }

      localPoint.copy(hits[0].point);
      const latDeg = Math.asin(Math.max(-1, Math.min(1, localPoint.y))) * (180 / Math.PI);
      const lonDeg = Math.atan2(-localPoint.z, localPoint.x) * (180 / Math.PI);

      const match = COUNTRY_FEATURES.find((f) => geoContains(f, [lonDeg, latDeg]));
      const matchId = match ? match.id || match.properties?.name : null;

      if (matchId !== st.lastCountryId) {
        st.lastCountryId = matchId;
        clearHoveredBorder();
        if (match) {
          const rings = extractFeatureRings(match);
          const group = new THREE.Group();
          group.add(new THREE.LineSegments(buildLineGeometryFromRings(rings, 1.007), highlightMat));
          group.add(new THREE.LineSegments(buildLineGeometryFromRings(rings, 1.01), highlightMat));
          activeBorderGroup = group;
          globeGroup.add(group);
          setHoveredCountry(match.properties?.name || 'Country');
        } else {
          setHoveredCountry(null);
        }
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    let rafId = 0;
    const spherical = new THREE.Spherical();
    const animate = () => {
      const st = stateRef.current;

      // Smooth reset back to default view
      if (st.resetRequested) {
        camera.position.lerp(defaultTargetPos, 0.12);
        if (camera.position.distanceTo(defaultTargetPos) < 0.02) {
          camera.position.copy(defaultTargetPos);
          st.resetRequested = false;
        }
      }

      // Spin smoothly when user hovers or holds the left/right control buttons
      if (st.spinDir !== 0) {
        spherical.setFromVector3(camera.position);
        spherical.theta += st.spinDir * 0.025;
        camera.position.setFromSpherical(spherical);
      }

      // When cursor is removed, gently level polar angle back to Equator (North Pole top, South Pole bottom)
      if (!st.hovering && !st.dragging && !st.resetRequested) {
        spherical.setFromVector3(camera.position);
        if (Math.abs(spherical.phi - EQUATOR_PHI) > 0.001) {
          spherical.phi += (EQUATOR_PHI - spherical.phi) * 0.08;
          camera.position.setFromSpherical(spherical);
        }
      }

      // Pause auto-spin while hovering on the globe so user controls movement directly
      controls.autoRotate = st.autoSpin && !st.hovering && !st.dragging && st.spinDir === 0;
      controls.update();

      // Keep sunlight anchored softly relative to camera so rotated continents stay illuminated
      sun.position.copy(camera.position).add(sunOffset);

      if (st.hovering && st.needsRaycast) {
        st.needsRaycast = false;
        updateHoveredCountry();
      } else if (!st.hovering && activeBorderGroup) {
        clearHoveredBorder();
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      controls.dispose();
      clearHoveredBorder();
      allBordersGeom.dispose();
      allBordersMat.dispose();
      highlightMat.dispose();
      earthGeom.dispose();
      earthMat.dispose();
      atmosGeom.dispose();
      atmosMat.dispose();
      dayTex.dispose();
      bumpTex.dispose();
      renderer.dispose();
    };
  }, [shouldReduceMotion]);

  const rotateByAngle = (deltaTheta, deltaPhi = 0) => {
    const controls = stateRef.current.controls;
    if (!controls) return;
    const camera = controls.object;
    const spherical = new THREE.Spherical().setFromVector3(camera.position);
    spherical.theta += deltaTheta;
    spherical.phi = Math.max(
      Math.PI * 0.16,
      Math.min(Math.PI * 0.84, spherical.phi + deltaPhi)
    );
    camera.position.setFromSpherical(spherical);
    controls.update();
  };

  const handlePointerEnter = (e) => {
    const st = stateRef.current;
    st.hovering = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const st = stateRef.current;

    if (!st.hovering) {
      st.hovering = true;
      st.lastX = e.clientX;
      st.lastY = e.clientY;
    }

    const dx = Math.max(-36, Math.min(36, e.clientX - st.lastX));
    const dy = Math.max(-36, Math.min(36, e.clientY - st.lastY));
    st.lastX = e.clientX;
    st.lastY = e.clientY;

    // Move globe smoothly with pointer rotation when hovering (OrbitControls handles active drag)
    if (!st.dragging && (dx !== 0 || dy !== 0)) {
      rotateByAngle(-dx * 0.0055, -dy * 0.004);
    }

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    st.ndcX = (relX / rect.width) * 2 - 1;
    st.ndcY = -((relY / rect.height) * 2 - 1);
    st.needsRaycast = true;
    setTooltipPos({ x: relX, y: relY });
  };

  const handlePointerDown = (e) => {
    const st = stateRef.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
  };

  const handlePointerLeave = () => {
    const st = stateRef.current;
    st.hovering = false;
    st.dragging = false;
    st.lastCountryId = null;
    setHoveredCountry(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rotateByAngle(-0.25);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      rotateByAngle(0.25);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      rotateByAngle(0, -0.2);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      rotateByAngle(0, 0.2);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.52, ease: MOTION_EASE, delay: 0.1 }}
      className="relative mx-auto flex w-full max-w-[320px] flex-col items-center sm:max-w-[390px] lg:max-w-[420px]"
    >
      <div className="relative aspect-square w-full">
        <motion.div
          ref={mountRef}
          tabIndex={0}
          role="img"
          aria-label="Interactive Planet Earth globe with country borders. Drag to spin, hover any country to highlight its border, or use the controls below."
          whileHover={{ scale: 1.015 }}
          transition={STANDARD_TRANSITION}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          className="h-full w-full cursor-grab rounded-full select-none focus-visible:outline-2 focus-visible:outline-[#A3FF12] active:cursor-grabbing"
        />

        {/* Floating Country Tooltip near pointer */}
        <AnimatePresence>
          {hoveredCountry && (
            <motion.div
              key={hoveredCountry}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.12 }}
              style={{
                left: `${Math.min(Math.max(tooltipPos.x, 70), 340)}px`,
                top: `${Math.max(tooltipPos.y - 36, 12)}px`,
              }}
              className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-full border border-[#A3FF12]/60 bg-[#041518]/92 px-3 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-[#A3FF12] shadow-lg"
            >
              {hoveredCountry}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Intuitive User Controls Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center rounded-full border border-white/15 bg-[#071F24] p-1">
          <button
            type="button"
            onPointerEnter={() => {
              stateRef.current.spinDir = -1;
            }}
            onPointerLeave={() => {
              stateRef.current.spinDir = 0;
            }}
            onClick={() => rotateByAngle(-0.4)}
            aria-label="Spin globe west"
            title="Hover or click to spin West"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-[#A3FF12]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            aria-label={autoSpin ? 'Pause globe auto-rotation' : 'Resume globe auto-rotation'}
            title={autoSpin ? 'Pause auto-rotation' : 'Resume auto-rotation'}
            className="flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] text-slate-200 transition-colors hover:bg-white/10 hover:text-[#A3FF12]"
          >
            {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{hoveredCountry ? hoveredCountry : autoSpin ? 'Drag · Hover' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onPointerEnter={() => {
              stateRef.current.spinDir = 1;
            }}
            onPointerLeave={() => {
              stateRef.current.spinDir = 0;
            }}
            onClick={() => rotateByAngle(0.4)}
            aria-label="Spin globe east"
            title="Hover or click to spin East"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-[#A3FF12]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            stateRef.current.resetRequested = true;
          }}
          aria-label="Reset globe view"
          title="Reset globe orientation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#071F24] text-slate-300 transition-colors hover:border-[#A3FF12] hover:text-[#A3FF12]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
