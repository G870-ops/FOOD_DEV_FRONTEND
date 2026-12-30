import { useEffect, useRef, useContext } from 'react';
import * as THREE from 'three';
import { StoreContext } from '../../context/StoreContext';

const Hero3D = () => {
  const mountRef = useRef(null);
  const { theme } = useContext(StoreContext);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === 'dark';
    const accent = isDark ? 0x00ffcc : 0xff6347;
    const gold = isDark ? 0xa855f7 : 0xffc107;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.6);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(accent, 2.5, 18);
    rimLight.position.set(-3, 2, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // 3D Gourmet Plate
    const plateGeo = new THREE.CylinderGeometry(1.75, 1.35, 0.18, 48);
    const plateMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x16213e : 0xffffff,
      roughness: 0.2,
      metalness: 0.4
    });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    group.add(plate);

    // Glowing Rim Ring
    const rimGeo = new THREE.TorusGeometry(1.75, 0.055, 16, 48);
    const rimMat = new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 0.6,
      roughness: 0.25,
      metalness: 0.7
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.08;
    group.add(rim);

    // 3D Burger / Gourmet Dome Layers
    const bunBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.9, 0.26, 32),
      new THREE.MeshStandardMaterial({ color: 0xf4a261, roughness: 0.6 })
    );
    bunBottom.position.y = 0.22;
    group.add(bunBottom);

    const patty = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 1.0, 0.22, 32),
      new THREE.MeshStandardMaterial({ color: 0x6d3b1a, roughness: 0.75 })
    );
    patty.position.y = 0.46;
    group.add(patty);

    const cheese = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.08, 1.55),
      new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.35 })
    );
    cheese.position.y = 0.6;
    cheese.rotation.y = Math.PI / 4;
    group.add(cheese);

    const bunTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xe76f51, roughness: 0.5 })
    );
    bunTop.position.y = 0.64;
    group.add(bunTop);

    // Orbiting Spice/Flavor Orbs
    const orbs = [];
    const orbGeo = new THREE.SphereGeometry(0.11, 16, 16);
    for (let i = 0; i < 6; i++) {
      const orbMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? accent : gold,
        emissive: i % 2 === 0 ? accent : gold,
        emissiveIntensity: 0.5
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.userData = { angle: (i / 6) * Math.PI * 2, radius: 2.25 };
      group.add(orb);
      orbs.push(orb);
    }

    let isDragging = false;
    let prevX = 0;
    let targetRotY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.012;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.008;
      }
      group.rotation.y += (targetRotY - group.rotation.y) * 0.1;
      group.position.y = Math.sin(t * 2) * 0.12;
      group.rotation.x = Math.sin(t * 1.2) * 0.08 + 0.15;

      orbs.forEach((orb, idx) => {
        const a = orb.userData.angle + t * 0.9;
        orb.position.set(
          Math.cos(a) * orb.userData.radius,
          0.4 + Math.sin(t * 2.5 + idx) * 0.25,
          Math.sin(a) * orb.userData.radius
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
    };
  }, [theme]);

  return (
    <div
      ref={mountRef}
      title="Drag to rotate 3D dish"
      style={{
        width: '100%',
        height: '100%',
        cursor: 'grab',
        touchAction: 'none'
      }}
    />
  );
};

export default Hero3D;
