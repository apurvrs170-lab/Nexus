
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


// =====================================
// NEXUS ADVANCED THREE.JS EXPERIENCE
// =====================================

const container = document.getElementById("orb");

if (container && window.THREE) {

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

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.outputEncoding = THREE.sRGBEncoding;

  container.appendChild(renderer.domElement);

  // MAIN ENERGY SPHERE

  const orbGroup = new THREE.Group();
  scene.add(orbGroup);

  const coreGeometry = new THREE.IcosahedronGeometry(1, 4);

  const coreMaterial = new THREE.MeshStandardMaterial({
    color: 0x8255ff,
    emissive: 0x4515bb,
    emissiveIntensity: 1.5,
    metalness: 0.8,
    roughness: 0.2,
    wireframe: true
  });

  const core = new THREE.Mesh(
    coreGeometry,
    coreMaterial
  );

  orbGroup.add(core);

  // INNER ENERGY CORE

  const innerGeometry = new THREE.IcosahedronGeometry(
    0.65, 3
  );

  const innerMaterial = new THREE.MeshBasicMaterial({
    color: 0x42d9ff,
    wireframe: true,
    transparent: true,
    opacity: 0.5
  });

  const innerOrb = new THREE.Mesh(
    innerGeometry,
    innerMaterial
  );

  orbGroup.add(innerOrb);

  // OUTER WIREFRAME SHELL

  const outerGeometry = new THREE.IcosahedronGeometry(
    1.35, 2
  );

  const outerMaterial = new THREE.MeshBasicMaterial({
    color: 0x42d9ff,
    wireframe: true,
    transparent: true,
    opacity: 0.2
  });

  const outerOrb = new THREE.Mesh(
    outerGeometry,
    outerMaterial
  );

  orbGroup.add(outerOrb);

  // ORBITING RINGS

  const rings = [];

  for (let i = 0; i < 3; i++) {

    const ringGeometry = new THREE.TorusGeometry(
      1.65 + i * 0.12,
      0.008,
      8,
      120
    );

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0x9165ff : 0x42d9ff,
      transparent: true,
      opacity: 0.55
    });

    const ring = new THREE.Mesh(
      ringGeometry,
      ringMaterial
    );

    ring.rotation.x = Math.PI / 2 + i * 0.65;
    ring.rotation.y = i * 0.8;

    orbGroup.add(ring);
    rings.push(ring);
  }

  // FLOATING PARTICLES

  const particleCount = 900;

  const positions = new Float32Array(
    particleCount * 3
  );

  for (let i = 0; i < particleCount; i++) {

    const radius = 1.7 + Math.random() * 1.5;

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(
      2 * Math.random() - 1
    );

    positions[i * 3] =
      radius * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] =
      radius * Math.sin(phi) * Math.sin(theta);

    positions[i * 3 + 2] =
      radius * Math.cos(phi);
  }

  const particleGeometry = new THREE.BufferGeometry();

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x8c83ff,
    size: 0.025,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  scene.add(particles);

  // LIGHTING

  const purpleLight = new THREE.PointLight(
    0x9165ff, 4, 10
  );

  purpleLight.position.set(2, 2, 3);
  scene.add(purpleLight);

  const cyanLight = new THREE.PointLight(
    0x42d9ff, 3, 10
  );

  cyanLight.position.set(-3, -2, 2);
  scene.add(cyanLight);

  scene.add(
    new THREE.AmbientLight(0xffffff, 0.8)
  );

  // MOUSE INTERACTION

  let mouseX = 0;
  let mouseY = 0;

  let targetX = 0;
  let targetY = 0;

  container.addEventListener("pointermove", (e) => {

    const rect = container.getBoundingClientRect();

    targetX =
      ((e.clientX - rect.left) / rect.width - 0.5) * 1.2;

    targetY =
      ((e.clientY - rect.top) / rect.height - 0.5) * 1.2;

  });

  container.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
  });

  // ANIMATION

  const clock = new THREE.Clock();

  function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    mouseX += (targetX - mouseX) * 0.04;
    mouseY += (targetY - mouseY) * 0.04;

    orbGroup.rotation.y += 0.003;
    orbGroup.rotation.x += 0.0015;

    orbGroup.rotation.y += mouseX * 0.002;
    orbGroup.rotation.x += mouseY * 0.002;

    innerOrb.rotation.y = -time * 0.15;
    innerOrb.rotation.x = time * 0.1;

    outerOrb.rotation.y = time * 0.08;
    outerOrb.rotation.x = -time * 0.05;

    rings.forEach((ring, i) => {
      ring.rotation.z += 0.002 * (i + 1);
    });

    particles.rotation.y = time * 0.025;
    particles.rotation.x = time * 0.015;

    const pulse = 1 + Math.sin(time * 2) * 0.025;
    orbGroup.scale.setScalar(pulse);

    renderer.render(scene, camera);
  }

  // ENTRANCE ANIMATION

  if (window.gsap) {
    gsap.from(orbGroup.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1.8,
      ease: "elastic.out(1, 0.5)",
      delay: 0.5
    });
  }

  animate();

  // RESPONSIVE RESIZING

  const resizeObserver = new ResizeObserver(() => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );
  });

  resizeObserver.observe(container);
}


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
