import './styles.css';

const stage = document.querySelector('#stage');
const rendererSelect = document.querySelector('#renderer-select');
const resetButton = document.querySelector('#reset-scene');
const backendBadge = document.querySelector('#backend-badge');
const statusMessage = document.querySelector('#status-message');
const errorPanel = document.querySelector('#error-panel');
const metrics = {
  fps: document.querySelector('#fps'),
  frameTime: document.querySelector('#frame-time'),
  drawCalls: document.querySelector('#draw-calls'),
  activeMeshes: document.querySelector('#active-meshes')
};

let active = null;
let rendererGeneration = 0;
let frameSamples = [];
let lastFrame = 0;
let lastStats = 0;

function setStatus(message, backend = 'INITIALIZING') {
  statusMessage.textContent = message;
  backendBadge.textContent = backend;
}
function showError(error) {
  errorPanel.hidden = false;
  errorPanel.textContent = error instanceof Error ? error.message : String(error);
  setStatus('Renderer failed to initialize', 'ERROR');
}
function clearError() { errorPanel.hidden = true; errorPanel.textContent = ''; }
function isCurrentGeneration(generation) { return generation === rendererGeneration; }
function assertCurrentGeneration(generation) {
  if (!isCurrentGeneration(generation)) {
    const error = new Error('Renderer initialization was superseded by a newer selection.');
    error.name = 'AbortError';
    throw error;
  }
}
function resizeCanvas(canvas, pixelRatio = 1) {
  const rect = stage.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * pixelRatio));
  canvas.height = Math.max(1, Math.floor(rect.height * pixelRatio));
}
function updateStats(now, drawCalls, activeMeshes) {
  if (lastFrame) {
    frameSamples.push(now - lastFrame);
    if (frameSamples.length > 90) frameSamples.shift();
  }
  lastFrame = now;
  if (now - lastStats < 500 || frameSamples.length < 2) return;
  const average = frameSamples.reduce((sum, value) => sum + value, 0) / frameSamples.length;
  metrics.fps.textContent = String(Math.round(1000 / Math.max(average, 0.1)));
  metrics.frameTime.textContent = average.toFixed(2) + ' ms';
  metrics.drawCalls.textContent = Number.isFinite(drawCalls) ? String(drawCalls) : '—';
  metrics.activeMeshes.textContent = Number.isFinite(activeMeshes) ? String(activeMeshes) : '—';
  lastStats = now;
}
function resetMetrics() {
  frameSamples = [];
  lastFrame = 0;
  lastStats = 0;
  Object.values(metrics).forEach((node) => { node.textContent = '—'; });
}
function checkCapabilities() {
  const webgpu = Boolean(navigator.gpu);
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2');
  document.querySelector('#webgpu-pill').textContent = 'WebGPU: ' + (webgpu ? 'available' : 'unavailable');
  document.querySelector('#webgl2-pill').textContent = 'WebGL2: ' + (gl ? 'available' : 'unavailable');
  document.querySelector('#gpu-status').textContent = webgpu
    ? 'The browser exposes navigator.gpu. Adapter/device availability still depends on the hardware, browser policy, and runtime initialization.'
    : 'No navigator.gpu API is exposed. The selected framework may use its WebGL2 path if available.';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
}

async function loadSampleGlbBytes() {
  const response = await fetch('/assets/synjs-sample.glb.b64');
  if (!response.ok) throw new Error(`Unable to load shared GLB fixture (${response.status}).`);
  const encoded = (await response.text()).trim();
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}

function addThreeScene(scene, THREE) {
  scene.background = new THREE.Color(0x0b1428);
  scene.fog = new THREE.Fog(0x0b1428, 15, 38);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(8, 6, 10);
  camera.lookAt(0, 1, 0);
  scene.add(new THREE.HemisphereLight(0xb9d7ff, 0x20243d, 2.0));
  const key = new THREE.DirectionalLight(0xffe2c2, 3.2);
  key.position.set(-5, 9, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  const fill = new THREE.PointLight(0x6f79ff, 22, 18);
  fill.position.set(5, 3, -3);
  scene.add(fill);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(32, 32), new THREE.MeshStandardMaterial({ color: 0x18243a, roughness: 0.92, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.04;
  floor.receiveShadow = true;
  scene.add(floor);

  const material = new THREE.MeshStandardMaterial({ color: 0xd9e4ff, metalness: 0.25, roughness: 0.28 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffb35c, metalness: 0.72, roughness: 0.2 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xff4eaa, metalness: 0.18, roughness: 0.32 });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.15, 48, 32), material);
  sphere.position.set(0, 1.25, 0);
  sphere.castShadow = true;
  scene.add(sphere);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), gold);
  box.position.set(-3, 0.75, -0.4);
  box.castShadow = true;
  scene.add(box);
  const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.78, 0.24, 120, 16), pink);
  torus.position.set(3, 1.15, 0);
  torus.castShadow = true;
  scene.add(torus);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.8, 0.28, 64), new THREE.MeshStandardMaterial({ color: 0x263754, metalness: 0.45, roughness: 0.38 }));
  pedestal.position.y = 0.14;
  scene.add(pedestal);
  return { camera, sphere, box, torus };
}

function disposeThreeScene(scene) {
  scene.traverse((object) => {
    if (object.geometry) object.geometry.dispose();
    if (object.material) {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((entry) => entry.dispose());
    }
  });
}

async function startThree(generation) {
  // Load only the selected renderer so the initial application bundle stays small.
  const [THREE, { WebGPURenderer }, { GLTFLoader }] = await Promise.all([
    import('three'),
    import('three/webgpu'),
    import('three/addons/loaders/GLTFLoader.js')
  ]);
  assertCurrentGeneration(generation);
  const scene = new THREE.Scene();
  const objects = addThreeScene(scene, THREE);
  let fixtureScene;
  try {
    const assetBytes = await loadSampleGlbBytes();
    assertCurrentGeneration(generation);
    const gltf = await new GLTFLoader().parseAsync(assetBytes, '/assets/');
    fixtureScene = gltf.scene;
    assertCurrentGeneration(generation);
    let fixtureMeshCount = 0;
    gltf.scene.traverse((object) => {
      if (object.isMesh) fixtureMeshCount += 1;
    });
    if (fixtureMeshCount === 0) {
      throw new Error('Three.js loaded the GLB container but found no renderable mesh.');
    }
    gltf.scene.name = 'SYN.js shared GLB fixture';
    gltf.scene.position.set(0, 0.15, 3.2);
    gltf.scene.scale.setScalar(0.68);
    scene.add(gltf.scene);
  } catch (error) {
    if (fixtureScene && fixtureScene.parent !== scene) disposeThreeScene(fixtureScene);
    disposeThreeScene(scene);
    throw error;
  }
  const renderer = new WebGPURenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  let backend;
  try {
    assertCurrentGeneration(generation);
    setStatus('Initializing Three.js WebGPU renderer with automatic WebGL2 fallback…');
    await renderer.init();
    assertCurrentGeneration(generation);
    backend = renderer.backend?.isWebGPUBackend ? 'WEBGPU' : 'THREE.JS';
    stage.replaceChildren(renderer.domElement);
    stage.dataset.glbLoaded = 'true';
    setStatus('Scene and shared GLB fixture loaded. Drag to rotate; auto-animation is enabled.', backend);
  } catch (error) {
    disposeThreeScene(scene);
    try {
      await renderer.dispose();
    } catch (cleanupError) {
      console.warn('Three.js cleanup after initialization failure also failed.', cleanupError);
    }
    throw error;
  }
  let pointerDown = false;
  let previousX = 0;
  const onDown = (event) => { pointerDown = true; previousX = event.clientX; };
  const onUp = () => { pointerDown = false; };
  const onMove = (event) => {
    if (!pointerDown) return;
    const delta = event.clientX - previousX;
    previousX = event.clientX;
    objects.camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), -delta * 0.006);
    objects.camera.lookAt(0, 1, 0);
  };
  renderer.domElement.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  renderer.domElement.addEventListener('pointermove', onMove);
  const resize = () => {
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    objects.camera.aspect = width / height;
    objects.camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  };
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  const render = (time) => {
    objects.sphere.rotation.y = time * 0.00035;
    objects.box.rotation.y = time * 0.00022;
    objects.torus.rotation.x = time * 0.00018;
    renderer.render(scene, objects.camera);
    updateStats(performance.now(), renderer.info.render.drawCalls, scene.children.length);
  };
  renderer.setAnimationLoop(render);
  return {
    async dispose() {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      disposeThreeScene(scene);
      await renderer.dispose();
    }
  };
}

async function startBabylon(generation) {
  // Scene loading relies on Babylon's default loading-screen side effect.
  await import('@babylonjs/core/Loading/loadingScreen.js');
  assertCurrentGeneration(generation);
  // Babylon's substantial engine modules are split into on-demand chunks.
  const [
    { Engine: BabylonEngine },
    { WebGPUEngine },
    { Scene: BabylonScene },
    { ArcRotateCamera },
    { Vector3: BabylonVector3, Color4, Color3 },
    { HemisphericLight },
    { DirectionalLight },
    { PointLight },
    { PBRMaterial },
    { MeshBuilder },
    { ShadowGenerator },
    { AppendSceneAsync }
  ] = await Promise.all([
    import('@babylonjs/core/Engines/engine.js'),
    import('@babylonjs/core/Engines/webgpuEngine.js'),
    import('@babylonjs/core/scene.js'),
    import('@babylonjs/core/Cameras/arcRotateCamera.js'),
    import('@babylonjs/core/Maths/math.js'),
    import('@babylonjs/core/Lights/hemisphericLight.js'),
    import('@babylonjs/core/Lights/directionalLight.js'),
    import('@babylonjs/core/Lights/pointLight.js'),
    import('@babylonjs/core/Materials/PBR/pbrMaterial.js'),
    import('@babylonjs/core/Meshes/meshBuilder.js'),
    import('@babylonjs/core/Lights/Shadows/shadowGenerator.js'),
    import('@babylonjs/core/Loading/sceneLoader.js'),
    import('@babylonjs/loaders/glTF/index.js')
  ]);
  assertCurrentGeneration(generation);
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-label', 'Babylon.js comparison scene');
  let engine;
  let backend = 'BABYLON WEBGL2';
  if (navigator.gpu) {
    const webgpuEngine = new WebGPUEngine(canvas, { antialias: true, adaptToDeviceRatio: true });
    try {
      await webgpuEngine.initAsync();
      assertCurrentGeneration(generation);
      engine = webgpuEngine;
      backend = 'BABYLON WEBGPU';
    } catch (error) {
      webgpuEngine.dispose();
      if (!isCurrentGeneration(generation)) throw error;
      console.warn('Babylon WebGPU initialization failed; trying WebGL2.', error);
    }
  }
  if (!engine) {
    engine = new BabylonEngine(canvas, true, { preserveDrawingBuffer: false, stencil: true, powerPreference: 'high-performance' }, true);
  }
  const scene = new BabylonScene(engine);
  scene.clearColor = new Color4(0.043, 0.078, 0.157, 1);
  const camera = new ArcRotateCamera('camera', -Math.PI / 2.8, Math.PI / 2.8, 13, new BabylonVector3(0, 1, 0), scene);
  camera.attachControl(canvas, true);
  camera.wheelPrecision = 45;
  new HemisphericLight('hemi', new BabylonVector3(0, 1, 0), scene).intensity = 1.35;
  const key = new DirectionalLight('key', new BabylonVector3(0.4, -1, -0.5), scene);
  key.position = new BabylonVector3(-5, 9, 6);
  key.intensity = 2.1;
  const fill = new PointLight('fill', new BabylonVector3(5, 3, -3), scene);
  fill.diffuse = new Color3(0.44, 0.47, 1);
  fill.intensity = 1.1;

  const floor = MeshBuilder.CreateGround('floor', { width: 32, height: 32 }, scene);
  const floorMat = new PBRMaterial('floor-material', scene);
  floorMat.albedoColor = new Color3(0.07, 0.1, 0.17);
  floorMat.roughness = 0.92;
  floor.material = floorMat;

  const sphere = MeshBuilder.CreateSphere('hero-sphere', { diameter: 2.3, segments: 48 }, scene);
  sphere.position.set(0, 1.25, 0);
  const sphereMat = new PBRMaterial('hero-material', scene);
  sphereMat.albedoColor = new Color3(0.72, 0.8, 1);
  sphereMat.metallic = 0.25;
  sphereMat.roughness = 0.28;
  sphere.material = sphereMat;

  const box = MeshBuilder.CreateBox('gold-box', { size: 1.5 }, scene);
  box.position.set(-3, 0.75, -0.4);
  const goldMat = new PBRMaterial('gold-material', scene);
  goldMat.albedoColor = new Color3(1, 0.55, 0.18);
  goldMat.metallic = 0.72;
  goldMat.roughness = 0.2;
  box.material = goldMat;

  const torus = MeshBuilder.CreateTorusKnot('pink-knot', { radius: 0.78, tube: 0.24, radialSegments: 120, tubularSegments: 16 }, scene);
  torus.position.set(3, 1.15, 0);
  const pinkMat = new PBRMaterial('pink-material', scene);
  pinkMat.albedoColor = new Color3(1, 0.2, 0.62);
  pinkMat.metallic = 0.18;
  pinkMat.roughness = 0.32;
  torus.material = pinkMat;

  const pedestal = MeshBuilder.CreateCylinder('pedestal', { height: 0.28, diameterTop: 3.3, diameterBottom: 3.6, tessellation: 64 }, scene);
  pedestal.position.y = 0.14;
  const pedestalMat = new PBRMaterial('pedestal-material', scene);
  pedestalMat.albedoColor = new Color3(0.12, 0.18, 0.29);
  pedestalMat.metallic = 0.45;
  pedestalMat.roughness = 0.38;
  pedestal.material = pedestalMat;

  const shadows = new ShadowGenerator(1024, key);
  shadows.addShadowCaster(sphere);
  shadows.addShadowCaster(box);
  shadows.addShadowCaster(torus);
  floor.receiveShadows = true;
  const meshesBeforeFixture = scene.meshes.length;
  let assetBlobUrl;
  try {
    const assetBytes = await loadSampleGlbBytes();
    assertCurrentGeneration(generation);
    assetBlobUrl = URL.createObjectURL(new Blob([assetBytes], { type: 'model/gltf-binary' }));
    await AppendSceneAsync(assetBlobUrl, scene, { pluginExtension: '.glb' });
    assertCurrentGeneration(generation);
    const fixtureMeshes = scene.meshes
      .slice(meshesBeforeFixture)
      .filter((mesh) => mesh.getTotalVertices() > 0);
    if (fixtureMeshes.length === 0) {
      throw new Error('Babylon.js loaded the GLB container but found no renderable mesh.');
    }
    fixtureMeshes.forEach((mesh) => {
      mesh.position.set(0, 0.15, 3.2);
      mesh.scaling.scaleInPlace(0.68);
      shadows.addShadowCaster(mesh);
    });
  } catch (error) {
    scene.dispose();
    engine.dispose();
    throw error;
  } finally {
    if (assetBlobUrl) URL.revokeObjectURL(assetBlobUrl);
  }
  assertCurrentGeneration(generation);
  stage.replaceChildren(canvas);
  stage.dataset.glbLoaded = 'true';
  setStatus('Scene and shared GLB fixture loaded. Drag to orbit; auto-animation is enabled.', backend);
  engine.runRenderLoop(() => {
    const time = performance.now();
    sphere.rotation.y = time * 0.00035;
    box.rotation.y = time * 0.00022;
    torus.rotation.x = time * 0.00018;
    scene.render();
    updateStats(time, Number.NaN, scene.meshes.length);
  });
  const onResize = () => engine.resize();
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(stage);
  window.addEventListener('resize', onResize);
  return {
    dispose() {
      engine.stopRenderLoop();
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      camera.detachControl();
      scene.dispose();
      engine.dispose();
    }
  };
}

async function restart() {
  const generation = ++rendererGeneration;
  if (active) {
    const previous = active;
    active = null;
    try {
      await previous.dispose();
    } catch (error) {
      console.warn('Previous renderer cleanup failed while switching backends.', error);
    }
  }
  if (!isCurrentGeneration(generation)) return;
  clearError();
  resetMetrics();
  stage.dataset.glbLoaded = 'false';
  stage.replaceChildren();

  try {
    const next = rendererSelect.value === 'babylon' ? await startBabylon(generation) : await startThree(generation);
    // A renderer can finish asynchronous initialization after the user has
    // already selected another backend. Dispose stale instances immediately.
    if (generation !== rendererGeneration) {
      await next.dispose();
      return;
    }
    active = next;
  } catch (error) {
    // Ignore errors from an initialization attempt superseded by a newer one.
    if (generation !== rendererGeneration) return;
    console.error(error);
    showError(error);
  }
}
rendererSelect.addEventListener('change', restart);
resetButton.addEventListener('click', restart);
window.addEventListener('beforeunload', () => {
  rendererGeneration += 1;
  const previous = active;
  active = null;
  if (previous) Promise.resolve(previous.dispose()).catch((error) => console.warn('Renderer cleanup during unload failed.', error));
});
checkCapabilities();
restart();
