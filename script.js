
lucide.createIcons();

// LOADING SCREEN

window.addEventListener("load", () => {
  gsap.to(".loader", {
    opacity: 0,
    duration: 0.8,
    delay: 1,
    onComplete: () => {
      document.querySelector(".loader").style.display = "none";
    }
  });

  gsap.from(".glass", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.12,
    delay: 1.3
  });
});

// THEME SWITCH

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// SIDEBAR NAVIGATION

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    document.querySelectorAll(".nav-link")
      .forEach(item => item.classList.remove("active"));

    link.classList.add("active");
  });
});

// THREE.JS 3D ORB

const container = document.getElementById("orb");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setSize(
  container.clientWidth,
  container.clientHeight
);

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
);

container.appendChild(renderer.domElement);

const geometry = new THREE.IcosahedronGeometry(1.2, 4);

const material = new THREE.MeshStandardMaterial({
  color: 0x9165ff,
  wireframe: true,
  emissive: 0x4520aa,
  emissiveIntensity: 1.5
});

const orb = new THREE.Mesh(geometry, material);

scene.add(orb);

const light = new THREE.PointLight(0x42d9ff, 3, 10);
light.position.set(2, 2, 3);

scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambient);

// Animation loop

function animate() {
  requestAnimationFrame(animate);

  orb.rotation.x += 0.002;
  orb.rotation.y += 0.005;

  renderer.render(scene, camera);
}

animate();

// RESIZE 3D CANVAS

window.addEventListener("resize", () => {
  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
});

// CUSTOM CURSOR EFFECT

const cursor = document.createElement("div");

cursor.style.cssText = `
  position:fixed;
  width:10px;
  height:10px;
  border-radius:50%;
  background:#42d9ff;
  pointer-events:none;
  z-index:9999;
  box-shadow:0 0 15px #42d9ff;
  display:none;
`;

document.body.appendChild(cursor);

if (window.matchMedia("(pointer:fine)").matches) {
  cursor.style.display = "block";

  window.addEventListener("mousemove", e => {
    gsap.to(cursor, {
      x: e.clientX - 5,
      y: e.clientY - 5,
      duration: 0.15
    });
  });
}
