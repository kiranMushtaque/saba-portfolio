import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { Pause, Play, RotateCcw } from 'lucide-react';

// Pre-allocated math helpers outside render loop (zero GC)
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.45, 'rgba(198, 149, 131, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSilkSheenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d4d4d4';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const val = 195 + Math.floor(Math.sin(y * 0.25) * 25);
      ctx.fillStyle = `rgb(${val}, ${val}, ${val})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  return tex;
}

function createCoutureRibbonGeometry(
  rx: number,
  ry: number,
  rz: number,
  twistFreq: number,
  tubeRadius: number,
  phaseOffset: number,
): THREE.TubeGeometry {
  const points: THREE.Vector3[] = [];
  const steps = 96;
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2 + phaseOffset;
    const x = Math.sin(t) * rx + Math.sin(t * 2) * 0.24;
    const y = Math.sin(t * twistFreq) * ry;
    const z = Math.cos(t) * rz + Math.cos(t * 2) * 0.22;
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal');
  return new THREE.TubeGeometry(curve, 220, tubeRadius, 24, true);
}

export default function HeroSculpture3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);
  const resetTriggerRef = useRef(false);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 300);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'pan-y';
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const initialAspect = width / height;
    const camera = new THREE.PerspectiveCamera(35, initialAspect, 0.1, 100);
    camera.position.set(
      0,
      0.35,
      initialAspect < 1 ? 7.9 / Math.max(initialAspect, 0.72) : 7.6,
    );
    camera.lookAt(0, 0, 0);

    // Rich studio IBL reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Luxury Fashion Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xfef3ec, 0x241a18, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.4);
    keyLight.position.set(4.5, 6.0, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Dynamic orbiting rose-gold shimmer light
    const shimmerLight = new THREE.PointLight(0xe5a490, 6.5, 14, 1.8);
    shimmerLight.position.set(-3.2, 2.2, 3.0);
    scene.add(shimmerLight);

    const rimLight = new THREE.DirectionalLight(0xd99e8b, 1.8);
    rimLight.position.set(-4.5, 2.0, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffe7dc, 3.0, 4.0, 2.0);
      softbox.position.set(3.4, 2.2, 3.8);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Silk / Brushed Rose-Gold Materials
    const silkTex = createSilkSheenTexture();
    silkTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const roseGoldSilkMat = new THREE.MeshPhysicalMaterial({
      color: 0xd99e8b,
      metalness: 0.94,
      roughness: 0.14,
      roughnessMap: silkTex,
      anisotropy: 0.9,
      anisotropyRotation: 0.25,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12,
    });

    const champagnePearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4ece3,
      metalness: 0.18,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      sheen: 1.0,
      sheenRoughness: 0.28,
      sheenColor: new THREE.Color(0xffe0d3),
      iridescence: 0.45,
      iridescenceIOR: 1.3,
    });

    const iridescentObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x141316,
      metalness: 0.35,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.85,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 420],
    });

    const roseOrbiterMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.65,
      roughness: 0.15,
      clearcoat: 0.85,
    });

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const disposables: Array<{ dispose: () => void }> = [
      silkTex,
      roseGoldSilkMat,
      champagnePearlMat,
      iridescentObsidianMat,
      roseOrbiterMat,
      envTexture,
    ];

    // 1. Primary Centerpiece: Sculpted Marquise / Teardrop Iridescent Gem Core
    const gemPoints = [
      new THREE.Vector2(0.0, -0.98),
      new THREE.Vector2(0.18, -0.72),
      new THREE.Vector2(0.46, -0.24),
      new THREE.Vector2(0.54, 0.08),
      new THREE.Vector2(0.42, 0.48),
      new THREE.Vector2(0.14, 0.86),
      new THREE.Vector2(0.0, 1.04),
    ];
    const gemGeo = new THREE.LatheGeometry(gemPoints, 48);
    gemGeo.computeTangents();
    disposables.push(gemGeo);

    const gemMesh = new THREE.Mesh(gemGeo, iridescentObsidianMat);
    gemMesh.castShadow = !isSoftwareGl;
    sculptureGroup.add(gemMesh);

    // 2. Delicate Rose-Gold Equatorial Collar Halo around the Gem
    const collarRingGeo = new THREE.TorusGeometry(0.68, 0.022, 20, 96);
    disposables.push(collarRingGeo);
    const collarRing = new THREE.Mesh(collarRingGeo, roseGoldSilkMat);
    collarRing.rotation.x = Math.PI * 0.42;
    collarRing.rotation.y = Math.PI * 0.14;
    sculptureGroup.add(collarRing);

    // 3. Sculpted Finial Tips (Top & Bottom Rose-Gold Accents)
    const finialGeo = new THREE.ConeGeometry(0.075, 0.24, 24);
    disposables.push(finialGeo);
    const topFinial = new THREE.Mesh(finialGeo, roseGoldSilkMat);
    topFinial.position.set(0, 1.24, 0);
    sculptureGroup.add(topFinial);

    const bottomFinial = new THREE.Mesh(finialGeo, roseGoldSilkMat);
    bottomFinial.rotation.x = Math.PI;
    bottomFinial.position.set(0, -1.2, 0);
    sculptureGroup.add(bottomFinial);

    // 4. Sweeping Couture Rose-Gold Silk Ribbon (Closed Lissajous 3D Loop)
    const roseRibbonGeo = createCoutureRibbonGeometry(
      1.68,
      0.92,
      1.48,
      2,
      0.055,
      0,
    );
    roseRibbonGeo.computeTangents();
    disposables.push(roseRibbonGeo);
    const roseRibbonGroup = new THREE.Group();
    const roseRibbonMesh = new THREE.Mesh(roseRibbonGeo, roseGoldSilkMat);
    roseRibbonMesh.castShadow = !isSoftwareGl;
    roseRibbonGroup.add(roseRibbonMesh);
    roseRibbonGroup.rotation.set(0.22, 0.15, -0.18);
    sculptureGroup.add(roseRibbonGroup);

    // 5. Counter-Sweeping Champagne Pearl Silk Ribbon
    const pearlRibbonGeo = createCoutureRibbonGeometry(
      1.44,
      1.08,
      1.32,
      2,
      0.036,
      Math.PI * 0.55,
    );
    pearlRibbonGeo.computeTangents();
    disposables.push(pearlRibbonGeo);
    const pearlRibbonGroup = new THREE.Group();
    const pearlRibbonMesh = new THREE.Mesh(pearlRibbonGeo, champagnePearlMat);
    pearlRibbonMesh.castShadow = !isSoftwareGl;
    pearlRibbonGroup.add(pearlRibbonMesh);
    pearlRibbonGroup.rotation.set(-0.28, -0.35, 0.24);
    sculptureGroup.add(pearlRibbonGroup);

    // 6. Sleek Outer Rose-Gold Hairline Halo
    const haloGeo = new THREE.TorusGeometry(2.05, 0.012, 16, 128);
    disposables.push(haloGeo);
    const haloMesh = new THREE.Mesh(haloGeo, roseGoldSilkMat);
    haloMesh.rotation.set(Math.PI * 0.44, -Math.PI * 0.12, 0);
    sculptureGroup.add(haloMesh);

    // 7. Instanced Floating Pearls & Rose-Gold Dewdrops (36 elements)
    const pearlCount = 36;
    const pearlGeo = new THREE.SphereGeometry(0.05, 16, 16);
    disposables.push(pearlGeo);
    const pearlsInstanced = new THREE.InstancedMesh(
      pearlGeo,
      roseOrbiterMat,
      pearlCount,
    );
    pearlsInstanced.frustumCulled = false;

    const pearlOrbits = Array.from({ length: pearlCount }, (_, i) => {
      const t = (i / pearlCount) * Math.PI * 2;
      return {
        angle: t,
        radius: 1.25 + (i % 5) * 0.25,
        yBase: Math.sin(t * 2) * 1.05,
        speed: 0.12 + (i % 4) * 0.035,
        scale: 0.45 + (i % 4) * 0.26,
      };
    });

    const ivoryColor = new THREE.Color(0xfaf8f5);
    const roseAccentColor = new THREE.Color(0xd99e8b);
    const champagneColor = new THREE.Color(0xe5dacd);
    for (let i = 0; i < pearlCount; i++) {
      const c =
        i % 3 === 0 ? ivoryColor : i % 3 === 1 ? roseAccentColor : champagneColor;
      pearlsInstanced.setColorAt(i, c);
    }
    if (pearlsInstanced.instanceColor) {
      pearlsInstanced.instanceColor.needsUpdate = true;
    }
    scene.add(pearlsInstanced);

    // 8. Ground Contact Glow / Soft Shadow Plane
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    });
    disposables.push(shadowTex, shadowGeo, shadowMat);
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, -1.92, 0);
    scene.add(contactShadow);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer drag + fluid parallax state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.18;
    let targetRotX = 0.08;
    let currentRotY = -0.18;
    let currentRotX = 0.08;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerOffsetX = nx * 0.2;
        pointerOffsetY = ny * 0.12;
      }
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.009;
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.65, 0.65);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 300);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = aspect < 1 ? 7.9 / Math.max(aspect, 0.72) : 7.6;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => e.preventDefault();
    const onContextRestored = () => renderer.render(scene, camera);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(delta: number, elapsed: number) {
      if (resetTriggerRef.current) {
        targetRotY = -0.18;
        targetRotX = 0.08;
        resetTriggerRef.current = false;
      }

      if (autoSpinRef.current && !isDragging && !prefersReducedMotion) {
        targetRotY += delta * 0.28;
      }

      const scrollDepth =
        typeof window !== 'undefined'
          ? Math.min(window.scrollY / 850, 1) * 0.55
          : 0;

      currentRotY = THREE.MathUtils.damp(
        currentRotY,
        targetRotY + pointerOffsetX + scrollDepth,
        5.0,
        delta,
      );
      currentRotX = THREE.MathUtils.damp(
        currentRotX,
        targetRotX + pointerOffsetY + scrollDepth * 0.22,
        5.0,
        delta,
      );

      sculptureGroup.rotation.y = currentRotY;
      sculptureGroup.rotation.x = currentRotX;

      if (!prefersReducedMotion) {
        // Gentle couture breathing float
        sculptureGroup.position.y = Math.sin(elapsed * 1.15) * 0.1;

        // Intertwining silk ribbons gliding smoothly
        roseRibbonGroup.rotation.y = 0.15 + elapsed * 0.22;
        roseRibbonGroup.rotation.z = -0.18 + Math.sin(elapsed * 0.6) * 0.09;

        pearlRibbonGroup.rotation.y = -0.35 - elapsed * 0.18;
        pearlRibbonGroup.rotation.x = -0.28 + Math.cos(elapsed * 0.55) * 0.08;

        collarRing.rotation.z = elapsed * 0.35;
        haloMesh.rotation.z = -elapsed * 0.12;

        // Shimmer light orbiting for liquid rose-gold highlights
        shimmerLight.position.x = Math.cos(elapsed * 0.55) * 3.6;
        shimmerLight.position.z = Math.sin(elapsed * 0.55) * 3.6;
      }

      for (let i = 0; i < pearlCount; i++) {
        const d = pearlOrbits[i];
        const a = d.angle + (prefersReducedMotion ? 0 : elapsed * d.speed);
        const bob = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4 + i) * 0.12;
        _dummy.position.set(
          Math.cos(a) * d.radius,
          d.yBase + bob,
          Math.sin(a) * d.radius,
        );
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        pearlsInstanced.setMatrixAt(i, _dummy.matrix);
      }
      pearlsInstanced.instanceMatrix.needsUpdate = true;
    }

    updateScene(0.016, 0);
    renderer.render(scene, camera);

    if (!prefersReducedMotion) {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();
        updateScene(delta, elapsed);
        renderer.render(scene, camera);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="relative flex h-full min-h-[340px] w-full items-center justify-center p-8 text-center sm:min-h-[420px]">
        <div>
          <p className="font-serif text-3xl text-[#FAF8F5]">Saba Shah</p>
          <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#C69583]">
            Brand Architecture · Karachi
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[360px] w-full select-none sm:min-h-[460px] lg:min-h-[580px]">
      {/* Isolated WebGL canvas container (no backdrop-filter overlays over canvas) */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D couture ribbon and pearl sculpture"
      />

      {/* Sleek floating bottom control bar */}
      <div className="pointer-events-auto absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 border border-[#FAF8F5]/12 bg-[#141417]/90 px-4 py-1.5 text-[11px] text-[#E5DACD]">
        <span className="hidden sm:inline whitespace-nowrap text-[#A8A097]">
          Drag to orbit
        </span>
        <span className="hidden sm:inline text-[#FAF8F5]/20" aria-hidden="true">
          |
        </span>
        <button
          type="button"
          onClick={() => setAutoSpin((prev) => !prev)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#E5DACD] transition-colors duration-150 hover:text-[#C69583] focus-visible:outline-2 focus-visible:outline-[#C69583]"
          aria-label={autoSpin ? 'Pause 3D rotation' : 'Resume 3D rotation'}
        >
          {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{autoSpin ? 'Pause' : 'Animate'}</span>
        </button>
        <span className="text-[#FAF8F5]/20" aria-hidden="true">
          |
        </span>
        <button
          type="button"
          onClick={() => {
            resetTriggerRef.current = true;
          }}
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#E5DACD] transition-colors duration-150 hover:text-[#C69583] focus-visible:outline-2 focus-visible:outline-[#C69583]"
          aria-label="Reset 3D view"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
