import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const MODEL_URL = `${import.meta.env.BASE_URL}models/rtx5090.glb`;
const METERS_TO_SCENE_UNITS = 10;

const ANCHORS_IN_MODEL_METERS = {
  fanLeft: [-0.0902, -0.0195, 0.032],
  fanRight: [0.0902, -0.0195, -0.032],
  fins: [0.11, 0.02, 0.01],
  connector: [0.037, 0, 0.053],
  frame: [-0.14, -0.02, -0.05],
  logo: [0.103, 0, 0.0613],
};

let templatePromise = null;

function loadGltf() {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader.loadAsync(MODEL_URL);
}

function addAnchors(modelRoot) {
  Object.entries(ANCHORS_IN_MODEL_METERS).forEach(([name, position]) => {
    const anchor = new THREE.Object3D();
    anchor.name = `anchor_${name}`;
    anchor.position.set(...position);
    modelRoot.add(anchor);
  });
}

const HUB_RADIUS_METERS = 0.0183;
const HUB_DEPTH_METERS = 0.004;
const HUB_FRONT_METERS = 0.0062;

function createBrushedMetalTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  const gradient = context.createConicGradient(0, size / 2, size / 2);
  const shades = ["#5a5a60", "#2a2a2e", "#76767c", "#2e2e32", "#5a5a60"];
  shades.forEach((shade, index) => gradient.addColorStop(index / (shades.length - 1), shade));
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createHubCap() {
  const material = new THREE.MeshPhysicalMaterial({
    map: createBrushedMetalTexture(),
    metalness: 0.9,
    roughness: 0.28,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
  });

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(HUB_RADIUS_METERS, HUB_RADIUS_METERS, HUB_DEPTH_METERS, 96),
    material
  );
  cap.rotation.x = Math.PI / 2;
  cap.position.z = HUB_FRONT_METERS - HUB_DEPTH_METERS / 2;
  return cap;
}

function replaceFanHubs(modelRoot) {
  const hubMeshes = [];
  modelRoot.traverse((object) => {
    if (object.material?.name === "fanHub") hubMeshes.push(object);
  });

  hubMeshes.forEach((hubMesh) => {
    hubMesh.visible = false;
    hubMesh.parent.add(createHubCap());
  });
}

function buildTemplate(gltf) {
  const modelRoot = gltf.scene;
  replaceFanHubs(modelRoot);
  addAnchors(modelRoot);

  const oriented = new THREE.Group();
  oriented.rotation.x = -Math.PI / 2;
  oriented.scale.setScalar(METERS_TO_SCENE_UNITS);
  oriented.add(modelRoot);

  const template = new THREE.Group();
  template.add(oriented);
  template.updateMatrixWorld(true);

  const center = new THREE.Box3().setFromObject(template).getCenter(new THREE.Vector3());
  oriented.position.sub(center);

  return template;
}

function loadTemplate() {
  if (!templatePromise) {
    templatePromise = loadGltf().then(buildTemplate);
  }
  return templatePromise;
}

export async function createGpuModel() {
  const template = await loadTemplate();
  const model = template.clone(true);

  const fans = ["fanLeft", "fanRight"]
    .map((name) => model.getObjectByName(name))
    .filter(Boolean);

  const anchors = Object.keys(ANCHORS_IN_MODEL_METERS).map((name) => {
    const anchor = model.getObjectByName(`anchor_${name}`);
    anchor.name = name;
    return anchor;
  });

  return { model, fans, anchors };
}
