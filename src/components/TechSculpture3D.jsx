import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TechSculpture3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 1.6, 8.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Cinematic Neon Lighting (Navy, Cyan, Purple)
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.8);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 18, 24);
    cyanLight.position.set(4.5, 4, 4.5);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 18, 24);
    purpleLight.position.set(-4.5, -2.5, 4);
    scene.add(purpleLight);

    const blueRimLight = new THREE.DirectionalLight(0x3b82f6, 2.2);
    blueRimLight.position.set(0, 6, -5);
    scene.add(blueRimLight);

    // Master Sculpture Group (shifted slightly right on desktop so left-aligned hero text stays crisp)
    const sculpture = new THREE.Group();
    const isDesktop = width >= 1024;
    sculpture.position.set(isDesktop ? 2.1 : 0, isDesktop ? -0.1 : -0.4, 0);
    sculpture.rotation.x = 0.36;
    sculpture.rotation.y = -0.35;
    scene.add(sculpture);

    // 1. Giant Floating Holographic Motherboard Base
    const boardGroup = new THREE.Group();
    sculpture.add(boardGroup);

    const boardGeo = new THREE.BoxGeometry(5.6, 0.14, 5.6);
    const boardMat = new THREE.MeshPhysicalMaterial({
      color: 0x060b19,
      metalness: 0.7,
      roughness: 0.25,
      transparent: true,
      opacity: 0.88,
      clearcoat: 0.8,
    });
    const boardMesh = new THREE.Mesh(boardGeo, boardMat);
    boardGroup.add(boardMesh);

    const boardEdges = new THREE.EdgesGeometry(boardGeo);
    const boardWire = new THREE.LineSegments(
      boardEdges,
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.7 })
    );
    boardGroup.add(boardWire);

    // Holographic Sub-Grid Plane
    const gridHelper = new THREE.GridHelper(6.6, 18, 0x22d3ee, 0x6366f1);
    gridHelper.position.y = -0.22;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.25;
    boardGroup.add(gridHelper);

    // 2. Glowing Circuit-Board Pathways on Motherboard
    const tracePositions = [];
    const traceColors = [];
    const cCyan = new THREE.Color(0x22d3ee);
    const cPurple = new THREE.Color(0xa855f7);

    for (let i = -2.4; i <= 2.4; i += 0.4) {
      if (Math.abs(i) < 0.7) continue;
      const col = Math.abs(Math.round(i * 10)) % 2 === 0 ? cCyan : cPurple;
      // Horizontal traces
      tracePositions.push(-2.6, 0.08, i, -0.9, 0.08, i);
      tracePositions.push(0.9, 0.08, i, 2.6, 0.08, i);
      // Vertical traces
      tracePositions.push(i, 0.08, -2.6, i, 0.08, -0.9);
      tracePositions.push(i, 0.08, 0.9, i, 0.08, 2.6);

      for (let k = 0; k < 8; k++) {
        traceColors.push(col.r, col.g, col.b);
      }
    }

    const traceGeo = new THREE.BufferGeometry();
    traceGeo.setAttribute('position', new THREE.Float32BufferAttribute(tracePositions, 3));
    traceGeo.setAttribute('color', new THREE.Float32BufferAttribute(traceColors, 3));
    const traceMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    boardGroup.add(new THREE.LineSegments(traceGeo, traceMat));

    // Surface-mount Chips / Capacitors around motherboard
    const chipGeo = new THREE.BoxGeometry(0.32, 0.16, 0.32);
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.35,
    });
    const chipCoords = [
      [-1.9, 0.14, -1.9],
      [1.9, 0.14, -1.9],
      [-1.9, 0.14, 1.9],
      [1.9, 0.14, 1.9],
      [-2.1, 0.14, 0],
      [2.1, 0.14, 0],
      [0, 0.14, -2.1],
      [0, 0.14, 2.1],
    ];
    chipCoords.forEach(([x, y, z]) => {
      const chip = new THREE.Mesh(chipGeo, chipMat);
      chip.position.set(x, y, z);
      boardGroup.add(chip);
    });

    // 3. Rotating 3D Processor / CPU Core
    const cpuGroup = new THREE.Group();
    cpuGroup.position.y = 0.65;
    sculpture.add(cpuGroup);

    const cpuBaseGeo = new THREE.BoxGeometry(1.55, 0.22, 1.55);
    const cpuBaseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.18,
    });
    const cpuBase = new THREE.Mesh(cpuBaseGeo, cpuBaseMat);
    cpuGroup.add(cpuBase);

    const cpuDieGeo = new THREE.BoxGeometry(0.95, 0.24, 0.95);
    const cpuDieMat = new THREE.MeshStandardMaterial({
      color: 0x1e1b4b,
      metalness: 0.8,
      roughness: 0.15,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.85,
    });
    const cpuDie = new THREE.Mesh(cpuDieGeo, cpuDieMat);
    cpuDie.position.y = 0.18;
    cpuGroup.add(cpuDie);

    const cpuWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.7, 0.48, 1.7)),
      new THREE.LineBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.9 })
    );
    cpuWire.position.y = 0.12;
    cpuGroup.add(cpuWire);

    // 4. Holographic Energy Waves / Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.025, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 })
    );
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = 0.65;
    sculpture.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.02, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.55 })
    );
    ring2.rotation.x = Math.PI / 2.3;
    ring2.rotation.y = 0.4;
    ring2.position.y = 0.75;
    sculpture.add(ring2);

    // 5. 3D Wireframe Technology Structure (Geodesic Halo)
    const wireframeSphere = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.2, 1),
      new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      })
    );
    wireframeSphere.position.y = 0.4;
    sculpture.add(wireframeSphere);

    // 6. Floating Interconnected Geometric Nodes
    const nodesGroup = new THREE.Group();
    sculpture.add(nodesGroup);
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
    const nodePositions = [
      [-2.4, 1.5, -1.2],
      [2.5, 1.8, -1.0],
      [-2.1, 1.3, 1.8],
      [2.2, 1.4, 1.9],
      [0.2, 2.35, -1.7],
      [-0.4, 2.25, 1.6],
    ];
    const nodeMeshes = nodePositions.map(([x, y, z], idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: idx % 2 === 0 ? 0x22d3ee : 0xa855f7,
        emissive: idx % 2 === 0 ? 0x22d3ee : 0xa855f7,
        emissiveIntensity: 1.2,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(x, y, z);
      mesh.userData = { baseY: y, phase: idx * 1.1 };
      nodesGroup.add(mesh);
      return mesh;
    });

    // Connect nodes to CPU core
    const linkPositions = [];
    nodePositions.forEach(([x, y, z]) => {
      linkPositions.push(0, 0.85, 0, x, y, z);
    });
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3));
    const linkLines = new THREE.LineSegments(
      linkGeo,
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32 })
    );
    nodesGroup.add(linkLines);

    // 7. Floating Digital Particles
    const particleCount = 260;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 16;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 12;

      const c = i % 2 === 0 ? cCyan : cPurple;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Parallax State
    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Responsive Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const desktop = w >= 1024;
      sculpture.position.x = desktop ? 2.1 : 0;
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Slow futuristic rotation + mouse parallax
      const targetRotY = -0.35 + t * 0.12 + mouse.x * 0.28;
      const targetRotX = 0.36 + Math.sin(t * 0.4) * 0.05 - mouse.y * 0.18;
      sculpture.rotation.y += (targetRotY - sculpture.rotation.y) * 0.05;
      sculpture.rotation.x += (targetRotX - sculpture.rotation.x) * 0.05;

      // Subtle cinematic camera drift
      camera.position.x += (mouse.x * 0.45 - camera.position.x) * 0.03;
      camera.position.y += (1.6 + mouse.y * 0.35 - camera.position.y) * 0.03;
      camera.lookAt(sculpture.position.x * 0.35, 0.2, 0);

      // Rotate CPU & energy rings
      cpuGroup.rotation.y = -t * 0.6;
      cpuGroup.position.y = 0.65 + Math.sin(t * 1.8) * 0.08;

      ring1.rotation.z = t * 0.5;
      ring1.scale.setScalar(1 + Math.sin(t * 2) * 0.03);

      ring2.rotation.z = -t * 0.4;
      ring2.rotation.y = 0.4 + Math.sin(t * 0.8) * 0.2;

      wireframeSphere.rotation.y = t * 0.08;
      wireframeSphere.rotation.z = t * 0.05;

      // Float geometric nodes
      nodeMeshes.forEach((node) => {
        node.position.y = node.userData.baseY + Math.sin(t * 1.6 + node.userData.phase) * 0.16;
        node.rotation.x = t * 0.8;
        node.rotation.y = t * 0.6;
      });

      particles.rotation.y = t * 0.03;
      particles.position.y = Math.sin(t * 0.4) * 0.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
