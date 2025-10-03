import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

var controls;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({color: "tomato"});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const light = new THREE.AmbientLight(0x404040, 20);
scene.add(light); 

const loader = new GLTFLoader();
loader.setPath('gltf/');

var loadGLTF = function (gltf){
    console.log(gltf);
    scene.add(gltf.scene);
}

loader.load('Spring2.gltf', loadGLTF);

camera.position.z = 5;

// mesh.position.y = 2;

function rotateMesh(event){
    switch (event.key){
        case "a":
            mesh.rotation.x += 0.1;
            break;
        case "q":
            mesh.rotation.x -= 0.1;
            break;
        case "z":
            mesh.rotation.y += 0.1;
            break;
        case "s":
            mesh.rotation.y -= 0.1;
            break;
        case "e":
            mesh.rotation.z += 0.1;
            break;
        case "d":
            mesh.rotation.z -= 0.1;
            break;
    }
}

function moveMesh(event){
    switch (event.key){
        case "r":
            mesh.position.x += 0.1;
            break;
        case "f":
            mesh.position.x -= 0.1;
            break;
        case "t":
            mesh.position.y += 0.1;
            break;
        case "g":
            mesh.position.y -= 0.1;
            break;
        case "y":
            mesh.position.z += 0.1;
            break;
        case "h":
            mesh.position.z -= 0.1;
            break;
    }
}

document.addEventListener("keydown", rotateMesh);
document.addEventListener("keydown", moveMesh);

controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2;

function animate(){
    // mesh.rotation.z += 0.01;

    renderer.render(scene, camera);
    controls.update();
    window.requestAnimationFrame(animate);
}

animate();

console.log(THREE);
console.log(renderer.domElement);