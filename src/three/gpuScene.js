import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createGpuModel } from "./gpuModel";
import { createRadialGlowTexture } from "./gpuMaterials";

const NVIDIA_GREEN = "#76B900";
const CAMERA_FOV = 30;
const POINTER_LERP = 0.06;

function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

function addEnvironment(scene, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  pmrem.dispose();
}

function addLights(scene) {
  const key = new THREE.DirectionalLight("#ffffff", 2.2);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const fill = new THREE.DirectionalLight("#cfd8ff", 0.4);
  fill.position.set(4, -1, 3);
  scene.add(fill);

  const greenRimLeft = new THREE.PointLight(NVIDIA_GREEN, 18, 9, 1.6);
  greenRimLeft.position.set(-2.6, 1.2, -1.6);
  scene.add(greenRimLeft);

  const greenRimRight = new THREE.PointLight(NVIDIA_GREEN, 12, 9, 1.6);
  greenRimRight.position.set(2.8, -1.4, -1.2);
  scene.add(greenRimRight);

  const movingLight = new THREE.PointLight("#ffffff", 6, 8, 1.8);
  movingLight.position.set(0, 1, 3);
  scene.add(movingLight);

  return { movingLight };
}

function createFloorPlane(texture, size, opacity, blending) {
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity,
    depthWrite: false,
    blending,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), material);
  plane.rotation.x = -Math.PI / 2;
  return plane;
}

function addFloorEffects(scene) {
  const glow = createFloorPlane(
    createRadialGlowTexture("rgba(118,185,0,0.9)", "rgba(118,185,0,0)"),
    [5.2, 2.4],
    0.32,
    THREE.AdditiveBlending
  );
  glow.position.y = -1.32;
  scene.add(glow);

  const shadow = createFloorPlane(
    createRadialGlowTexture("rgba(0,0,0,0.85)", "rgba(0,0,0,0)"),
    [3.6, 1.1],
    0.9,
    THREE.NormalBlending
  );
  shadow.position.y = -1.3;
  scene.add(shadow);

  return { glow, shadow };
}

function computeCameraDistance(aspect, fitWidth) {
  const verticalFov = THREE.MathUtils.degToRad(CAMERA_FOV);
  const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * aspect);
  const distanceForWidth = fitWidth / 2 / Math.tan(horizontalFov / 2);
  const distanceForHeight = (fitWidth * 0.62) / 2 / Math.tan(verticalFov / 2);
  return Math.max(distanceForWidth, distanceForHeight);
}

export function createGpuScene(canvas, options = {}) {
  const fitWidth = options.fitWidth ?? 4.2;
  const viewShiftY = options.viewShiftY ?? 0;
  const reducedMotion = Boolean(options.reducedMotion);

  const renderer = createRenderer(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 100);

  addEnvironment(scene, renderer);
  const { movingLight } = addLights(scene);
  const floor = addFloorEffects(scene);

  const stage = new THREE.Group();
  const parallax = new THREE.Group();
  stage.userData.fanSpeed = 1;
  stage.add(parallax);
  scene.add(stage);

  let fans = [];
  let anchors = [];
  const ready = createGpuModel().then((loaded) => {
    parallax.add(loaded.model);
    fans = loaded.fans;
    anchors = loaded.anchors;
    renderer.compile(scene, camera);
  });

  const pointerTarget = new THREE.Vector2();
  const pointerCurrent = new THREE.Vector2();
  const projected = new THREE.Vector3();
  const clock = new THREE.Clock();
  let viewport = { width: 1, height: 1 };
  let animationFrame = null;

  function resize(width, height) {
    viewport = { width, height };
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.set(0, 0.15, computeCameraDistance(camera.aspect, fitWidth));
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(width, height, 0, -height * viewShiftY, width, height);
    camera.updateProjectionMatrix();
  }

  function setPointer(x, y) {
    if (reducedMotion) return;
    pointerTarget.set(x, y);
  }

  function updateFloatingMotion(elapsed) {
    pointerCurrent.lerp(pointerTarget, POINTER_LERP);
    parallax.rotation.y = pointerCurrent.x * 0.35;
    parallax.rotation.x = -pointerCurrent.y * 0.18;

    const bob = reducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.06;
    parallax.position.y = bob;
    floor.shadow.material.opacity = 0.9 - bob * 2;

    movingLight.position.x = pointerCurrent.x * 3;
    movingLight.position.y = 1 + pointerCurrent.y * 2;
  }

  function spinFans(delta) {
    const speed = reducedMotion ? 0.15 : stage.userData.fanSpeed;
    fans.forEach((fan, index) => {
      const direction = index === 0 ? 1 : -1;
      fan.rotateZ(delta * 2.4 * speed * direction);
    });
  }

  function renderFrame() {
    const delta = Math.min(clock.getDelta(), 0.05);
    updateFloatingMotion(clock.elapsedTime);
    spinFans(delta);
    renderer.render(scene, camera);
    animationFrame = requestAnimationFrame(renderFrame);
  }

  function start() {
    if (animationFrame !== null) return;
    clock.getDelta();
    animationFrame = requestAnimationFrame(renderFrame);
  }

  function stop() {
    if (animationFrame === null) return;
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  function projectAnchor(name) {
    const anchor = anchors.find((item) => item.name === name);
    if (!anchor) return null;

    anchor.getWorldPosition(projected);
    projected.project(camera);

    return {
      x: ((projected.x + 1) / 2) * viewport.width,
      y: ((1 - projected.y) / 2) * viewport.height,
    };
  }

  function dispose() {
    stop();
    [floor.glow, floor.shadow].forEach((plane) => {
      plane.geometry.dispose();
      plane.material.map.dispose();
      plane.material.dispose();
    });
    scene.environment?.dispose();
    renderer.dispose();
  }

  return { ready, stage, floor, resize, setPointer, start, stop, projectAnchor, dispose };
}
