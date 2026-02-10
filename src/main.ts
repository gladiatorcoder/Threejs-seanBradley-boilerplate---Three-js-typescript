import './style.css'
import * as Three from 'three';
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import Stats from "three/addons/libs/stats.module.js";
import {GUI} from "dat.gui";

const scene = new Three.Scene()

const camera = new Three.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.z = 1.5

const renderer = new Three.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
});

new OrbitControls(camera, renderer.domElement);

const geometry = new Three.BoxGeometry()
const material = new Three.MeshNormalMaterial({ wireframe: true })

const cube = new Three.Mesh(geometry, material);
scene.add(cube);

const stats = new Stats();
document.body.appendChild(stats.dom);

const gui = new GUI();
const cubeFolder = gui.addFolder("Cube");
cubeFolder.add(cube.rotation, "x", 0, Math.PI * 2);
cubeFolder.add(cube.rotation, "y", 0, Math.PI * 2);
cubeFolder.add(cube.rotation, "z", 0, Math.PI * 2);
cubeFolder.open();

const cameraFolder = gui.addFolder("Camera");
cameraFolder.add(camera.position, "z", 0, 20);

// gui.add(cube.rotation, "x", 0, Math.PI * 2);
// gui.add(cube.rotation, "y", 0, Math.PI * 2);
// gui.add(cube.rotation, "z", 0, Math.PI * 2);

function animate() {
  requestAnimationFrame(animate)

  stats.begin();
  // cube.rotation.x += 0.01;
  // cube.rotation.y += 0.01;
  stats.end();

  renderer.render(scene, camera);
  stats.update();
}

animate()