import { useEffect, useRef, useContext } from 'react';
import * as THREE from 'three';
import { StoreContext } from '../../context/StoreContext';

const ThreeBackground = () => {
  const mountRef = useRef(null);
  const { theme } = useContext(StoreContext);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const isDark = theme === 'dark';
    const primaryColor = isDark ? 0x00ffcc : 0xff6347;
    const secondaryColor = isDark ? 0x8a2be2 : 0xffb347;

    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.7 : 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(primaryColor, 2, 50);
    pointLight.position.set(8, 10, 12);
    scene.add(pointLight);

    const shapes = [];
    const geometries = [
      new THREE.TorusGeometry(0.9, 0.28, 14, 32),
      new THREE.IcosahedronGeometry(0.85, 0),
      new THREE.OctahedronGeometry(0.75, 0),
      new THREE.SphereGeometry(0.5, 16, 16)
    ];

    for (let i = 0; i < 16; i++) {
      const geo = geometries[i % geometries.length];
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? primaryColor : secondaryColor,
        roughness: 0.35,
        metalness: isDark ? 0.7 : 0.25,
        transparent: true,
        opacity: isDark ? 0.22 : 0.16,
        wireframe: i % 3 === 0
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 32,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10 - 3
      );
      mesh.userData = {
        speedX: (Math.random() - 0.5) * 0.008,
        speedY: (Math.random() - 0.5) * 0.008,
        floatOffset: Math.random() * Math.PI * 2,
        baseY: mesh.position.y
      };
      scene.add(mesh);
      shapes.push(mesh);
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      shapes.forEach((mesh) => {
        mesh.rotation.x += mesh.userData.speedX;
        mesh.rotation.y += mesh.userData.speedY;
        mesh.position.y = mesh.userData.baseY + Math.sin(t * 0.8 + mesh.userData.floatOffset) * 0.8;
      });

      camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 1.0 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      shapes.forEach((m) => m.material.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
      aria-hidden="true"
    />
  );
};

export default ThreeBackground;
