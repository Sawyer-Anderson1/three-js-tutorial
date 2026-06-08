import './style.css'

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import * as THREE from "three";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera( 76, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio( window.devicePixelRation );
renderer.setSize( window.innerWidth, window.innerHeight );
camera.position.setZ(30);

renderer.render( scene, camera );

const geometry = new THREE.TorusGeometry( 10, 3, 16, 100 );
const material = new THREE.MeshStandardMaterial( { color: 0xFF6347 } );
const torus = new THREE.Mesh( geometry, material );

scene.add(torus);

const pointLight = new THREE.PointLight(0xffffff, 1000);
pointLight.position.set(15, 5, 5);

const directionalLight = new THREE.DirectionalLight(0xffffff);

scene.add(pointLight, directionalLight);

// const lightHelper = new THREE.PointLightHelper(pointLight);
// const gridHelper = new THREE.GridHelper(200, 50);
// scene.add(lightHelper, gridHelper);

// const controls = new OrbitControls(camera, renderer.domElement);

function addStar() {
  const geometry = new THREE.SphereGeometry(0.25, 24, 24);
  const material = new THREE.MeshStandardMaterial( { color: 0xfffff });
  const star = new THREE.Mesh( geometry, material );

  const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread( 100 ));
  star.position.set(x, y, z);

  scene.add(star);
}

Array(200).fill().forEach(addStar);

const loader = new THREE.TextureLoader();

const spaceTexture = loader.load( 'space.jpg' );
scene.background = spaceTexture

const jeffTexture = loader.load( 'jeff.png' );
const jeff = new THREE.Mesh(
  new THREE.BoxGeometry(3, 3, 3),
  new THREE.MeshBasicMaterial( { map: jeffTexture } )
);

scene.add(jeff);

const moonTexture = loader.load( 'moon.jpg' );
const normalTexture = loader.load( 'normal.jpg' );
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(3, 32, 32),
  new THREE.MeshStandardMaterial( { map: moonTexture } )
);

scene.add(moon);

moon.position.z = 30;
moon.position.setX(-10);

jeff.position.z = -5;
jeff.position.x = 2;

function moveCamera() {
  const t = document.body.getBoundingClientRect().top;

  moon.rotation.x += 0.05;
  moon.rotation.y += 0.075;
  moon.rotation.z += 0.05;

  jeff.rotation.y += 0.01;
  jeff.rotation.z += 0.01
  
  camera.rotation.x = t * -0.01;
  camera.rotation.y = t * -0.0002;
  camera.rotation.z = t * -0.0002;
}

document.body.onscroll = moveCamera;
moveCamera();

function animate() {
  // requestAnimationFrame( animate ); an old way (not compatible with VR, AR, etc.)
  
  torus.rotation.x += 0.01; // rotates by 0.01 every frame
  torus.rotation.y += 0.005;
  torus.rotation.z += 0.01;

  moon.rotation.x += 0.005;

  // controls.update();

  renderer.render( scene, camera );
}

renderer.setAnimationLoop( animate );