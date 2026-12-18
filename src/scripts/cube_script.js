import '../styles/style.css';
import * as THREE from 'three';

const canvas = document.querySelector('#bg');
const timer = new THREE.Timer();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 4 / 3, 0.1, 1000);
camera.position.setZ(30);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setPixelRatio(window.devicePixelRatio);

const texture = new THREE.TextureLoader().load('/images/hmm_nothing_here.png');
texture.colorSpace = THREE.SRGBColorSpace;

const cube = new THREE.Mesh(
	new THREE.BoxGeometry(20, 20, 20),
	new THREE.MeshBasicMaterial({ map: texture })
);
scene.add(cube);

function resize() {
	const w = canvas.clientWidth;
	const h = canvas.clientHeight;
	renderer.setSize(w, h, false); // false = keep the CSS size
	camera.aspect = w / h;
	camera.updateProjectionMatrix();
}
resize();
new ResizeObserver(resize).observe(canvas);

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