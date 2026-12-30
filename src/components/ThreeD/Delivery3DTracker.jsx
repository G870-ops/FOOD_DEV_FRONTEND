import { useEffect, useRef, useContext } from 'react';
import * as THREE from 'three';
import { StoreContext } from '../../context/StoreContext';

const Delivery3DTracker = ({ status = 'Food Processing' }) => {
  const mountRef = useRef(null);
  const { theme } = useContext(StoreContext);

  const progress =
    status === 'Delivered' ? 1 : status === 'Out for delivery' ? 0.55 : 0.12;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 110;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.6, 5.2);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === 'dark';
    const accent = isDark ? 0x00ffcc : 0xff6347;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const light = new THREE.DirectionalLight(0xffffff, 1.4);
    light.position.set(3, 5, 4);
    scene.add(light);

    // Road Track
    const road = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.12, 0.9),
      new THREE.MeshStandardMaterial({ color: isDark ? 0x1e293b : 0x334155, roughness: 0.7 })
    );
    scene.add(road);

    // Progress Glow Strip
    const stripWidth = Math.max(0.3, 6.4 * progress);
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(stripWidth, 0.14, 0.22),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.7
      })
    );
    strip.position.set(-3.2 + stripWidth / 2, 0.02, 0);
    scene.add(strip);

    // Kitchen Marker (Start)
    const kitchen = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.65, 0.5),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 })
    );
    kitchen.position.set(-3.1, 0.38, 0);
    scene.add(kitchen);

    // Home Marker (End)
    const home = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.75, 4),
      new THREE.MeshStandardMaterial({
        color: status === 'Delivered' ? 0x22c55e : 0x94a3b8,
        emissive: status === 'Delivered' ? 0x22c55e : 0x000000,
        emissiveIntensity: 0.5
      })
    );
    home.position.set(3.1, 0.44, 0);
    home.rotation.y = Math.PI / 4;
    scene.add(home);

    // Animated 3D Delivery Parcel/Scooter
    const courierGroup = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.45, 0.55),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.35,
        roughness: 0.3
      })
    );
    box.position.y = 0.42;
    courierGroup.add(box);
    scene.add(courierGroup);

    const targetX = -3.0 + progress * 6.0;
    courierGroup.position.x = targetX;

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      courierGroup.position.y = Math.abs(Math.sin(t * 4)) * 0.12;
      box.rotation.y = Math.sin(t * 1.5) * 0.25;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [status, progress, theme]);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '110px',
        borderRadius: '10px',
        overflow: 'hidden'
      }}
    />
  );
};

export default Delivery3DTracker;
