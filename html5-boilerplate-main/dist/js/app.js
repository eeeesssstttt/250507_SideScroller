import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const GROUND = 28;
const STARTX = -27;
const DELTA = 1/60;
const JUMPSPEED = 50;
const JUMPHEIGHT = 34;

var createHero = function(){
    var self = {};
    self.x = STARTX;
    self.y = GROUND;
    self.vx = 0;
    self.vy = 0;
    self.canJump = true
 
    // var setSpeed = function (vitesseX, vitesseY){
    //     self.vx = vitesseX;
    //     self.vy = vitesseY;
    // }
    
    var getSpeed = function(){
        return [self.vx, self.vy];
        
    }

    // self.setSpeed = setSpeed;
    
    self.getSpeed = getSpeed;

    return self;
}
 
var createIO = function(hero){
    function useKeyDown(event){
        switch (event.key){
            case "d":
                hero.vx = 1;
                break;
            case "q":
                hero.vx = -1;
                break;
            case " ":
                if (hero.canJump == true){
                    hero.vy = JUMPSPEED;
                    hero.canJump = false;
                }
            break;
        }
    }
    function useKeyUp(event){
        switch (event.key){
            case "d":
                hero.vx = 0;
                break;
            case "q":
                hero.vx = 0;
                break;
        }
    }
 
    document.addEventListener("keydown", useKeyDown);
    document.addEventListener("keyup", useKeyUp);

}
 
var createPhysics = function(hero){
    var self = {};
 
    var calculate = function(){
        var currentSpeed = hero.getSpeed();
        hero.x = hero.x + currentSpeed[0];
        hero.y += currentSpeed[1] * DELTA;
        if (hero.y <= GROUND){
            hero.y = GROUND
            hero.vy = 0;
            hero.canJump = true;
        }
        else if (hero.y >= JUMPHEIGHT){
            hero.vy = -JUMPSPEED;
        }
        if (hero.x == 200){
            hero.x = -190;
        }
        if (hero.x == -200){
            hero.x = 190;
        }
    }
    self.calculate = calculate;
    return self;
}

var createRenderEngine3d = function(hero){
    var self = {};

    // var controls;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const light = new THREE.AmbientLight(0x404040, 20);
    scene.add(light); 
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    
    // const geometry = new THREE.BoxGeometry(1,1,1);
    // const material = new THREE.MeshBasicMaterial({color: "white"});
    // const mesh = new THREE.Mesh(geometry, material);

    // mesh.position.z = 30;
    // mesh.position.y = 28;
    // scene.add(mesh);

    const map1 = new THREE.TextureLoader().load('img/rosalinam-right2.png');
    const map2 = new THREE.TextureLoader().load('img/rosalinam-left2.png');

    const materialSprite = new THREE.SpriteMaterial({map:map1});

    const sprite = new THREE.Sprite(materialSprite);
    
    sprite.scale.x = 3;
    sprite.scale.y = 2;
    scene.add(sprite);
    
    var init = function(){

        const loader = new GLTFLoader();
        loader.setPath('gltf/');
    
        var loadGLTF = function (gltf){
            console.log(gltf);
            scene.add(gltf.scene);
        }
        
        sprite.position.z = 30;

        loader.load('Spring.gltf', loadGLTF);
        
        camera.position.y = hero.y + 2;
        camera.position.z = 49;
        
                // controls = new OrbitControls(camera, renderer.domElement);
                // controls.enableDamping = true;
                // controls.dampingFactor = 0.05;
                // controls.maxPolarAngle = Math.PI / 2;
    }

    function onKeyDown(event){
        if (event.key == "d") {
            sprite.material.map = map1;
        }
        else if (event.key == "q") {
            sprite.material.map = map2;
        }
    }

    document.addEventListener("keydown", onKeyDown);

    var render = function(){

        camera.position.x = hero.x;
        camera.position.y = hero.y + 2;

        // mesh.position.x = hero.x;
        
        sprite.position.x = hero.x;
        sprite.position.y = hero.y;
        sprite.setSize = (100, 100);
        
        renderer.render(scene, camera);
    }

    init();
    self.render = render;
    return self;
}

// var frame = 0;
var cat = createHero();
var io = createIO(cat);
var physics = createPhysics(cat);
var renderEngine3d = createRenderEngine3d(cat);
var executeGame = function(){
    // frame++
    physics.calculate();
    renderEngine3d.render();
    console.log(cat.x);
    window.requestAnimationFrame(executeGame)
}
 
window.requestAnimationFrame(executeGame);