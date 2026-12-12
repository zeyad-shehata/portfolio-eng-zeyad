import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Scroll-choreographed interactive Three.js 3D engineering world.
 * Reacts smoothly to scroll progression, section atmosphere (ENG. ZEYAD Cyan -> NOVAIR Lime -> Award Gold),
 * and pointer parallax. Respects prefers-reduced-motion and pauses when tab is hidden.
 */
export const Scene3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return; // Graceful fallback if WebGL unavailable
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 11.2 : 7.6);

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x38bdf8, 42, 30);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe5b869, 28, 28);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const backLight = new THREE.DirectionalLight(0x60a5fa, 1.2);
    backLight.position.set(0, 6, -5);
    scene.add(backLight);

    // Master assembly (choreographed on scroll)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner sculpted metallic icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0d1526,
      emissive: 0x0ea5e9,
      emissiveIntensity: isMobile ? 0.14 : 0.24,
      metalness: 0.82,
      roughness: 0.26,
      flatShading: true,
      transparent: isMobile,
      opacity: isMobile ? 0.36 : 1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // 2. Outer glowing neural wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.58, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: isMobile ? 0.15 : 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // 3. Three counter-rotating precision orbital rings
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.012, 16, 120), ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    coreGroup.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xe5b869,
      transparent: true,
      opacity: 0.34,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.009, 16, 120), ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.22;
    coreGroup.add(ring2);

    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.18,
    });
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.007, 12, 100), ringMat3);
    ring3.rotation.y = Math.PI * 0.45;
    coreGroup.add(ring3);

    // 4. Orbiting crystalline data satellites
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satMatCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      metalness: 0.5,
      roughness: 0.2,
    });
    const satMatGold = new THREE.MeshStandardMaterial({
      color: 0xe5b869,
      emissive: 0xe5b869,
      emissiveIntensity: 0.65,
      metalness: 0.6,
      roughness: 0.2,
    });

    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(satGeo, i % 2 === 0 ? satMatCyan : satMatGold);
      coreGroup.add(mesh);
      satellites.push({
        mesh,
        radius: 2.15 + (i % 3) * 0.45,
        speed: (i % 2 === 0 ? 1 : -1) * (0.35 + i * 0.08),
        phase: (i * Math.PI) / 3,
        tilt: (i - 2.5) * 0.28,
      });
    }

    // 5. Deep 3D interactive particle field
    const particleCount = isMobile ? 420 : 1100;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x38bdf8);
    const cGold = new THREE.Color(0xe5b869);
    const cWhite = new THREE.Color(0xcbd5e1);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 26;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 18 - 2;
      const pick = i % 9 === 0 ? cGold : i % 3 === 0 ? cCyan : cWhite;
      colors[i3] = pick.r;
      colors[i3 + 1] = pick.g;
      colors[i3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Atmosphere target colors
    const colorCyan = new THREE.Color(0x38bdf8);
    const colorGold = new THREE.Color(0xe5b869);
    const colorLime = new THREE.Color(0xc8f135);
    const colorRose = new THREE.Color(0xb0697a);
    const currentAccent = colorCyan.clone();
    const currentSecondary = colorGold.clone();

    // Pointer & Scroll state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let scrollProgress = 0;
    let smoothScroll = 0;
    let novairWeight = 0;
    let awardWeight = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Detect proximity to #novair and #achievements for seamless atmospheric morphing
      const novairEl = document.getElementById('novair');
      if (novairEl) {
        const r = novairEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const inView = r.top < vh * 0.72 && r.bottom > vh * 0.22;
        novairWeight = inView ? 1 : 0;
      }

      const achEl = document.getElementById('achievements');
      if (achEl) {
        const r = achEl.getBoundingClientRect();
        const vh = window.innerHeight;
        awardWeight = r.top < vh * 0.7 && r.bottom > vh * 0.2 ? 1 : 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(animate);
        return;
      }

      const elapsed = prefersReduced ? 0.5 : clock.getElapsedTime();

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      // Determine RTL mirroring so Hero core stays balanced opposite copy
      const isRtl = document.documentElement.dir === 'rtl';
      const heroX = isMobile ? 0 : isRtl ? -2.35 : 2.35;

      // Choreographed scroll trajectory
      const targetX = heroX * Math.cos(smoothScroll * Math.PI * 1.45);
      const targetY = isMobile ? 1.15 - smoothScroll * 2.1 : 0.15 - Math.sin(smoothScroll * Math.PI * 2) * 0.95;
      const targetZ = -smoothScroll * 2.4 + Math.sin(smoothScroll * Math.PI) * 0.8;
      const targetScale = isMobile
        ? 0.72 - smoothScroll * 0.12
        : 1.0 - smoothScroll * 0.18 + novairWeight * 0.12;

      coreGroup.position.x += (targetX - coreGroup.position.x) * 0.06;
      coreGroup.position.y += (targetY - coreGroup.position.y) * 0.06;
      coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.06;
      const s = coreGroup.scale.x + (targetScale - coreGroup.scale.x) * 0.06;
      coreGroup.scale.setScalar(s);

      // Smooth atmospheric color shift: Cyan (ENG. ZEYAD) -> Lime/Rose (NOVAIR) -> Gold (Awards)
      const desiredAccent = novairWeight > 0.5 ? colorLime : awardWeight > 0.5 ? colorGold : colorCyan;
      const desiredSecondary = novairWeight > 0.5 ? colorRose : colorGold;
      currentAccent.lerp(desiredAccent, 0.04);
      currentSecondary.lerp(desiredSecondary, 0.04);

      wireMat.color.copy(currentAccent);
      ringMat1.color.copy(currentAccent);
      ringMat2.color.copy(currentSecondary);
      coreMat.emissive.copy(currentAccent);
      keyLight.color.copy(currentAccent);
      rimLight.color.copy(currentSecondary);
      satMatCyan.color.copy(currentAccent);
      satMatCyan.emissive.copy(currentAccent);
      satMatGold.color.copy(currentSecondary);
      satMatGold.emissive.copy(currentSecondary);

      // Continuous sculptural rotation + scroll torque + pointer parallax
      coreMesh.rotation.y = elapsed * 0.22 + smoothScroll * Math.PI * 2.6 + smoothMouseX * 0.45;
      coreMesh.rotation.x = elapsed * 0.14 + smoothMouseY * 0.35;

      wireMesh.rotation.y = -elapsed * 0.16 - smoothScroll * Math.PI * 1.8;
      wireMesh.rotation.z = elapsed * 0.09;

      ring1.rotation.z = elapsed * 0.28 + smoothScroll * 3.0;
      ring2.rotation.z = -elapsed * 0.22 - smoothScroll * 2.4;
      ring3.rotation.x = elapsed * 0.12 + smoothScroll * 1.6;

      // Orbit satellites
      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const a = elapsed * sat.speed + sat.phase + smoothScroll * 4;
        sat.mesh.position.set(
          Math.cos(a) * sat.radius,
          Math.sin(a * 1.2) * sat.radius * 0.45 + sat.tilt,
          Math.sin(a) * sat.radius
        );
        sat.mesh.rotation.x = elapsed * 0.9;
        sat.mesh.rotation.y = elapsed * 1.1;
      }

      // Parallax drift on starfield
      particles.rotation.y = elapsed * 0.018 + smoothMouseX * 0.08;
      particles.rotation.x = smoothScroll * 0.45 + smoothMouseY * 0.06;

      // Subtle camera breathing
      camera.position.x += (smoothMouseX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (-smoothMouseY * 0.32 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -1);

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      satGeo.dispose();
      satMatCyan.dispose();
      satMatGold.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
};
