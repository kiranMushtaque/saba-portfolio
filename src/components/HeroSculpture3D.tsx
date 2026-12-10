import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { RotateCcw, Pause, Play } from 'lucide-react';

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
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.68)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c8c8c8';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 180 + Math.floor(Math.sin(y * 0.4) * 20 + (y % 5) * 6);
      ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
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

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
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
    scene.fog = new THREE.FogExp2(0x0b0b0d, 0.045);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 7.6);
    camera.lookAt(0, 0, 0);

    // Studio environment reflection via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Warm / Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xeef2f8, 0x2a201b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0e2, 2.2);
    keyLight.position.set(4.5, 6.2, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd99e8b, 1.5);
    rimLight.position.set(-5.0, 2.5, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf3ece4, 0.65);
    fillLight.position.set(-4.0, -2.0, 3.5);
    scene.add(fillLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffe6d8, 2.4, 3.5, 1.6);
      softbox.position.set(3.2, 2.4, 3.6);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Procedural Textures & Materials
    const brushedTexture = createBrushedMetalTexture();
    brushedTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const roseGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd49e8b,
      metalness: 0.94,
      roughness: 0.18,
      roughnessMap: brushedTexture,
      anisotropy: 0.85,
      anisotropyRotation: 0.4,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
    });

    const champagneBeigeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe9dfd4,
      metalness: 0.32,
      roughness: 0.42,
      clearcoat: 0.2,
    });

    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x16161a,
      metalness: 0.28,
      roughness: 0.38,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    });

    const champagneWireMat = new THREE.MeshStandardMaterial({
      color: 0xc69583,
      metalness: 0.85,
      roughness: 0.24,
    });

    // Composite Sculpture Root Group (9+ distinct parts across 3 silhouette scales)
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const disposables: Array<{ dispose: () => void }> = [
      brushedTexture,
      roseGoldMat,
      champagneBeigeMat,
      obsidianMat,
      champagneWireMat,
      envTexture,
    ];

    // 1. Primary Silhouette: Beveled Architectural Brand Monolith (ExtrudeGeometry)
    const diamondShape = new THREE.Shape();
    diamondShape.moveTo(0, 1.15);
    diamondShape.lineTo(0.72, 0.22);
    diamondShape.lineTo(0.45, -1.05);
    diamondShape.lineTo(-0.45, -1.05);
    diamondShape.lineTo(-0.72, 0.22);
    diamondShape.closePath();

    const monolithGeo = new THREE.ExtrudeGeometry(diamondShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.08,
      bevelSegments: 4,
    });
    monolithGeo.center();
    monolithGeo.computeTangents();
    disposables.push(monolithGeo);

    const monolithMesh = new THREE.Mesh(monolithGeo, obsidianMat);
    monolithMesh.castShadow = !isSoftwareGl;
    monolithMesh.receiveShadow = !isSoftwareGl;
    sculptureGroup.add(monolithMesh);

    // 2. Inner Rose-Gold Core Frame (precision extruded trim)
    const coreShape = new THREE.Shape();
    coreShape.moveTo(0, 0.68);
    coreShape.lineTo(0.42, 0.12);
    coreShape.lineTo(0.26, -0.62);
    coreShape.lineTo(-0.26, -0.62);
    coreShape.lineTo(-0.42, 0.12);
    coreShape.closePath();

    const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    coreGeo.center();
    coreGeo.computeTangents();
    disposables.push(coreGeo);

    const coreMesh = new THREE.Mesh(coreGeo, roseGoldMat);
    coreMesh.castShadow = !isSoftwareGl;
    sculptureGroup.add(coreMesh);

    // 3. Lathe Architectural Collar Axis Pin
    const pinPoints = [
      new THREE.Vector2(0.01, -1.48),
      new THREE.Vector2(0.045, -1.38),
      new THREE.Vector2(0.03, -1.2),
      new THREE.Vector2(0.03, 1.2),
      new THREE.Vector2(0.045, 1.38),
      new THREE.Vector2(0.01, 1.48),
    ];
    const axisGeo = new THREE.LatheGeometry(pinPoints, 24);
    disposables.push(axisGeo);
    const axisMesh = new THREE.Mesh(axisGeo, champagneBeigeMat);
    sculptureGroup.add(axisMesh);

    // 4-6. Secondary Read: Three Interlocking Gimbal Orbital Rings
    const outerRingGeo = new THREE.TorusGeometry(1.92, 0.028, 20, 110);
    const midRingGeo = new THREE.TorusGeometry(1.62, 0.022, 18, 96);
    const innerRingGeo = new THREE.TorusGeometry(1.32, 0.018, 16, 84);
    disposables.push(outerRingGeo, midRingGeo, innerRingGeo);

    const outerRingGroup = new THREE.Group();
    const outerRingMesh = new THREE.Mesh(outerRingGeo, roseGoldMat);
    outerRingMesh.castShadow = !isSoftwareGl;
    outerRingGroup.add(outerRingMesh);
    outerRingGroup.rotation.set(Math.PI * 0.16, Math.PI * 0.08, 0);
    sculptureGroup.add(outerRingGroup);

    const midRingGroup = new THREE.Group();
    const midRingMesh = new THREE.Mesh(midRingGeo, champagneBeigeMat);
    midRingGroup.add(midRingMesh);
    midRingGroup.rotation.set(-Math.PI * 0.24, Math.PI * 0.22, 0);
    sculptureGroup.add(midRingGroup);

    const innerRingGroup = new THREE.Group();
    const innerRingMesh = new THREE.Mesh(innerRingGeo, champagneWireMat);
    innerRingGroup.add(innerRingMesh);
    innerRingGroup.rotation.set(Math.PI * 0.36, -Math.PI * 0.14, 0);
    sculptureGroup.add(innerRingGroup);

    // 7. Accent Detail: Precision Collar Nodes mounted on Outer Ring
    const collarGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.1, 16);
    disposables.push(collarGeo);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const collar = new THREE.Mesh(collarGeo, champagneBeigeMat);
      collar.position.set(Math.cos(angle) * 1.92, Math.sin(angle) * 1.92, 0);
      collar.rotation.z = angle;
      outerRingGroup.add(collar);
    }

    // 8. Architectural Pedestal Base Ring (grounded at bottom)
    const basePoints = [
      new THREE.Vector2(0.95, 0),
      new THREE.Vector2(1.18, 0),
      new THREE.Vector2(1.14, 0.06),
      new THREE.Vector2(0.88, 0.08),
      new THREE.Vector2(0.85, 0.02),
    ];
    const baseGeo = new THREE.LatheGeometry(basePoints, 48);
    disposables.push(baseGeo);
    const pedestalMesh = new THREE.Mesh(baseGeo, obsidianMat);
    pedestalMesh.position.set(0, -2.06, 0);
    pedestalMesh.receiveShadow = !isSoftwareGl;
    scene.add(pedestalMesh);

    const pedestalRimGeo = new THREE.TorusGeometry(1.15, 0.012, 12, 64);
    disposables.push(pedestalRimGeo);
    const pedestalRim = new THREE.Mesh(pedestalRimGeo, roseGoldMat);
    pedestalRim.rotation.x = Math.PI / 2;
    pedestalRim.position.set(0, -2.01, 0);
    scene.add(pedestalRim);

    // Contact Shadow Ground Plane
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    disposables.push(shadowTex, shadowGeo, shadowMat);
    const contactShadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadowPlane.rotation.x = -Math.PI / 2;
    contactShadowPlane.position.set(0, -2.08, 0);
    scene.add(contactShadowPlane);

    // 9. Instanced Orbital Kinetic Facets (>20 repeated elements -> InstancedMesh)
    const facetCount = 24;
    const facetGeo = new THREE.OctahedronGeometry(0.042, 0);
    disposables.push(facetGeo);
    const facetsInstanced = new THREE.InstancedMesh(
      facetGeo,
      roseGoldMat,
      facetCount,
    );
    facetsInstanced.frustumCulled = false;

    const facetOrbitData = Array.from({ length: facetCount }, (_, i) => {
      const t = (i / facetCount) * Math.PI * 2;
      return {
        angle: t,
        radius: 2.25 + (i % 3) * 0.24,
        yOffset: Math.sin(t * 2.5) * 0.85,
        speed: 0.14 + (i % 4) * 0.03,
        scale: 0.75 + (i % 3) * 0.28,
      };
    });

    const warmBeigeColor = new THREE.Color(0xf3ece4);
    const roseColor = new THREE.Color(0xd49e8b);
    for (let i = 0; i < facetCount; i++) {
      facetsInstanced.setColorAt(i, i % 3 === 0 ? warmBeigeColor : roseColor);
    }
    if (facetsInstanced.instanceColor) {
      facetsInstanced.instanceColor.needsUpdate = true;
    }
    scene.add(facetsInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer interaction state (drag + gentle parallax)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.22;
    let targetRotX = 0.08;
    let currentRotY = -0.22;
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
        pointerOffsetX = nx * 0.14;
        pointerOffsetY = ny * 0.09;
      }
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.008;
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.65, 0.65);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for responsive container sizing
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      renderer.render(scene, camera);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    // Animation loop with software WebGL afterDraw pacing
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
        targetRotY = -0.22;
        targetRotX = 0.08;
        resetTriggerRef.current = false;
      }

      if (autoSpinRef.current && !isDragging && !prefersReducedMotion) {
        targetRotY += delta * 0.24;
      }

      currentRotY = THREE.MathUtils.damp(
        currentRotY,
        targetRotY + pointerOffsetX,
        5.5,
        delta,
      );
      currentRotX = THREE.MathUtils.damp(
        currentRotX,
        targetRotX + pointerOffsetY,
        5.5,
        delta,
      );

      sculptureGroup.rotation.y = currentRotY;
      sculptureGroup.rotation.x = currentRotX;

      if (!prefersReducedMotion) {
        sculptureGroup.position.y = Math.sin(elapsed * 1.1) * 0.08;
        outerRingGroup.rotation.z = elapsed * 0.16;
        midRingGroup.rotation.y = elapsed * 0.24;
        innerRingGroup.rotation.x = Math.PI * 0.36 + elapsed * 0.28;
      }

      for (let i = 0; i < facetCount; i++) {
        const d = facetOrbitData[i];
        const a = d.angle + (prefersReducedMotion ? 0 : elapsed * d.speed);
        _dummy.position.set(
          Math.cos(a) * d.radius,
          d.yOffset + (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.3 + i) * 0.1),
          Math.sin(a) * d.radius,
        );
        _dummy.rotation.set(a * 0.7, elapsed * 0.6 + i, 0);
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        facetsInstanced.setMatrixAt(i, _dummy.matrix);
      }
      facetsInstanced.instanceMatrix.needsUpdate = true;
    }

    // Initial render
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
      <div className="relative flex h-full min-h-[380px] w-full items-center justify-center border border-[#C69583]/25 bg-[#121215] p-8 text-center">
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
    <div className="relative h-full min-h-[400px] w-full select-none lg:min-h-[540px]">
      {/* Isolated WebGL canvas container (no backdrop-filter overlays over canvas) */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D architectural sculpture"
      />

      {/* Minimal bottom control bar using solid/rgba surface (never backdrop-filter) */}
      <div className="pointer-events-auto absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 border border-[#FAF8F5]/12 bg-[#141417]/90 px-3.5 py-1.5 text-[11px] text-[#E5DACD]">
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
          <span>{autoSpin ? 'Pause' : 'Rotate'}</span>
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
          aria-label="Reset 3D camera angle"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
