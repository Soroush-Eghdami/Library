import { useEffect, useRef } from "react";
import * as THREE from "three";
import { BOOKS } from "../data/books";

const PALETTES = [
  { from: "#f6c76f", to: "#4b1f3f", ink: "#fff7ea" },
  { from: "#7ef0dd", to: "#0d2b46", ink: "#eafaf6" },
  { from: "#f9a8b4", to: "#3c1150", ink: "#fff2f4" },
  { from: "#6b5bd6", to: "#120b2c", ink: "#efeaff" },
  { from: "#f2b26b", to: "#5a2a1c", ink: "#fff4e6" },
  { from: "#a8c98a", to: "#1d3a30", ink: "#f3fbee" },
  { from: "#9db7e8", to: "#1b2440", ink: "#eef3ff" },
  { from: "#e8a0c8", to: "#3b1230", ink: "#fff0f7" },
];

// A deliberate constellation: books pushed toward the edges so the hero copy
// stays readable, with a few small ones drifting through the middle.
const LAYOUT = [
  { x: 4.9, y: 2.5, z: -2.2, ry: -0.48, rx: 0.05, rz: 0.12, scale: 1.08 },
  { x: -5.4, y: 2.2, z: -3.4, ry: 0.52, rx: -0.04, rz: -0.15, scale: 1.0 },
  { x: 2.5, y: -3.1, z: -1.7, ry: -0.22, rx: 0.08, rz: -0.1, scale: 1.18 },
  { x: -2.1, y: 3.7, z: -4.2, ry: 0.3, rx: -0.06, rz: 0.2, scale: 0.88 },
  { x: 6.9, y: -1.3, z: -4.6, ry: -0.6, rx: 0.03, rz: 0.08, scale: 0.96 },
  { x: -6.7, y: -1.9, z: -2.9, ry: 0.5, rx: 0.06, rz: -0.12, scale: 1.12 },
  { x: 0.7, y: 4.7, z: -5.6, ry: -0.08, rx: -0.08, rz: 0.16, scale: 0.82 },
  { x: -0.9, y: -4.5, z: -3.3, ry: 0.2, rx: 0.05, rz: -0.18, scale: 0.92 },
  { x: 8.3, y: 2.9, z: -6.6, ry: -0.7, rx: 0.02, rz: 0.1, scale: 0.76 },
  { x: -8.1, y: 3.7, z: -6.1, ry: 0.7, rx: -0.03, rz: -0.1, scale: 0.72 },
];

function drawSpacedText(ctx, text, x, y, spacing) {
  let cursor = x;
  for (const character of text) {
    ctx.fillText(character, cursor, y);
    cursor += ctx.measureText(character).width + spacing;
  }
}

function createCoverTexture(book, index) {
  const palette = PALETTES[index % PALETTES.length];
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  const background = ctx.createLinearGradient(0, 0, 512, 768);
  background.addColorStop(0, palette.from);
  background.addColorStop(1, palette.to);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 512, 768);

  const glow = ctx.createRadialGradient(360, 130, 10, 360, 130, 460);
  glow.addColorStop(0, "rgba(255,255,255,0.34)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 768);

  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1.2;
  for (const [radius, offset] of [
    [210, 360],
    [160, 360],
    [250, 360],
  ]) {
    ctx.beginPath();
    ctx.arc(offset, 130, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = palette.ink;
  ctx.globalAlpha = 0.78;
  ctx.font = '500 18px "Inter", sans-serif';
  ctx.textBaseline = "alphabetic";
  drawSpacedText(ctx, "BOOK-WORM", 44, 78, 5);

  ctx.globalAlpha = 0.55;
  ctx.textAlign = "right";
  ctx.fillText(`NO. ${String(index + 1).padStart(3, "0")}`, 468, 78);
  ctx.textAlign = "left";
  ctx.globalAlpha = 1;

  const title = book.title.toUpperCase();
  ctx.font = '400 68px "Instrument Serif", Georgia, serif';
  const words = title.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > 390 && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);

  const lineHeight = 74;
  const startY = 390 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((text, lineIndex) => {
    ctx.fillText(text, 44, startY + lineIndex * lineHeight);
  });

  ctx.globalAlpha = 0.9;
  ctx.font = '500 18px "Inter", sans-serif';
  drawSpacedText(ctx, book.author.toUpperCase(), 44, 690, 3.2);

  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(20, 20, 472, 728);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createRing(radius, tiltX, tiltY, opacity) {
  const points = [];
  for (let index = 0; index <= 160; index += 1) {
    const angle = (index / 160) * Math.PI * 2;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.72,
        0,
      ),
    );
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: 0xf5b544,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const line = new THREE.Line(geometry, material);
  line.rotation.x = tiltX;
  line.rotation.y = tiltY;
  return line;
}

export default function BookScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let cancelled = false;
    let cleanup = () => {};

    // Wait for the serif face so the painted covers look right, but never let
    // a slow font request hold the whole hero hostage.
    const fontsReady = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((resolve) => window.setTimeout(resolve, 1200)),
    ]);

    fontsReady.then(() => {
      if (cancelled) return;
      cleanup = initScene(mount);
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}

function initScene(mount) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  const width = mount.clientWidth || window.innerWidth;
  const height = mount.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0, 10);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  mount.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.6));

  const keyLight = new THREE.DirectionalLight(0xffe2b8, 2.2);
  keyLight.position.set(6, 8, 10);
  scene.add(keyLight);

  const violetLight = new THREE.PointLight(0xa78bfa, 60, 30);
  violetLight.position.set(-8, -4, 6);
  scene.add(violetLight);

  const tealLight = new THREE.PointLight(0x5eead4, 40, 26);
  tealLight.position.set(8, -5, 4);
  scene.add(tealLight);

  const group = new THREE.Group();
  scene.add(group);

  const disposables = [];
  const books = [];

  const sideMaterial = new THREE.MeshStandardMaterial({
    color: 0x14141c,
    roughness: 0.9,
    metalness: 0.05,
  });
  const backMaterial = new THREE.MeshStandardMaterial({
    color: 0x0b0b11,
    roughness: 0.95,
  });
  disposables.push(sideMaterial, backMaterial);

  const count = isMobile ? 7 : LAYOUT.length;

  for (let index = 0; index < count; index += 1) {
    const book = BOOKS[index % BOOKS.length];
    const spot = LAYOUT[index];
    const texture = createCoverTexture(book, index);
    const frontMaterial = new THREE.MeshBasicMaterial({ map: texture });
    const geometry = new THREE.BoxGeometry(1.5, 2.15, 0.16);

    const mesh = new THREE.Mesh(geometry, [
      sideMaterial,
      sideMaterial,
      sideMaterial,
      sideMaterial,
      frontMaterial,
      backMaterial,
    ]);

    mesh.position.set(spot.x, spot.y, spot.z);
    mesh.rotation.set(spot.rx, spot.ry, spot.rz);
    mesh.scale.setScalar(spot.scale);

    group.add(mesh);
    disposables.push(geometry, frontMaterial, texture);
    books.push({
      mesh,
      baseY: spot.y,
      baseRotationX: spot.rx,
      baseRotationY: spot.ry,
      phase: index * 1.7,
      speed: 0.45 + (index % 4) * 0.08,
    });
  }

  const rings = [
    createRing(8.6, 1.18, 0.08, 0.14),
    createRing(7.2, 1.32, -0.28, 0.1),
    createRing(9.8, 1.05, 0.34, 0.07),
  ];
  rings.forEach((ring) => {
    scene.add(ring);
    disposables.push(ring.geometry, ring.material);
  });

  const particleCount = isMobile ? 90 : 220;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let index = 0; index < particleCount; index += 1) {
    particlePositions[index * 3] = (Math.random() - 0.5) * 30;
    particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 18;
    particlePositions[index * 3 + 2] = -Math.random() * 14 + 2;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3),
  );
  const particleMaterial = new THREE.PointsMaterial({
    color: 0xf5b544,
    size: 0.035,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);
  disposables.push(particleGeometry, particleMaterial);

  const pointer = { x: 0, y: 0 };
  const onPointerMove = (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  let visible = true;
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0 },
  );
  intersectionObserver.observe(mount);

  const onVisibilityChange = () => {
    visible = !document.hidden;
  };

  let frame = 0;
  const clock = new THREE.Clock();

  const render = () => {
    renderer.render(scene, camera);
  };

  const animate = () => {
    frame = window.requestAnimationFrame(animate);
    if (!visible) return;

    const elapsed = clock.getElapsedTime();

    books.forEach((book) => {
      const { mesh, baseY, baseRotationX, baseRotationY, phase, speed } = book;
      mesh.position.y = baseY + Math.sin(elapsed * speed + phase) * 0.12;
      mesh.rotation.y =
        baseRotationY + Math.sin(elapsed * 0.18 + phase) * 0.12;
      mesh.rotation.x =
        baseRotationX + Math.cos(elapsed * 0.14 + phase) * 0.05;
    });

    group.rotation.y += (pointer.x * 0.16 - group.rotation.y) * 0.03;
    group.rotation.x += (-pointer.y * 0.1 - group.rotation.x) * 0.03;

    particles.rotation.y = elapsed * 0.01;
    rings.forEach((ring, index) => {
      ring.rotation.z = Math.sin(elapsed * 0.06 + index) * 0.08;
    });

    render();
  };

  const onResize = () => {
    const nextWidth = mount.clientWidth || window.innerWidth;
    const nextHeight = mount.clientHeight || window.innerHeight;
    camera.aspect = nextWidth / nextHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(nextWidth, nextHeight);
    if (reducedMotion) render();
  };

  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(mount);

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);

  if (reducedMotion) {
    render();
  } else {
    animate();
  }

  return () => {
    window.cancelAnimationFrame(frame);
    intersectionObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    disposables.forEach((item) => item.dispose?.());
    renderer.dispose();
    if (renderer.domElement.parentNode === mount) {
      mount.removeChild(renderer.domElement);
    }
  };
}
