import '../styles/style.css';
import * as THREE from 'three';

const canvas = document.querySelector('#bg');
const width = 400;
const height = 300;
const timer = new THREE.Timer();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, width/height, 0.1, 1000);
camera.position.setZ(30);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(width, height)
renderer.setPixelRatio(window.devicePixelRatio);

const texture = new THREE.TextureLoader().load('/images/hmm_nothing_here.png', () => {
	scene.add(cube);
});
texture.colorSpace = THREE.SRGBColorSpace;

const cube = new THREE.Mesh(
	new THREE.BoxGeometry(20, 20, 20),
	new THREE.MeshBasicMaterial({ map: texture })
);


function animate() {
	requestAnimationFrame(animate);

    timer.update();
	const dt = timer.getDelta();

	cube.rotation.x = (cube.rotation.x + 1.2 * dt) % (Math.PI * 2);
    cube.rotation.y = (cube.rotation.y + 1.2 * dt) % (Math.PI * 2);
    cube.rotation.z = (cube.rotation.z + 0.6 * dt) % (Math.PI * 2);
	renderer.render(scene, camera);
}
animate();