import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export const Background3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    // Add subtle fog to blend particles into the distance (matches slate-50 hex)
    scene.fog = new THREE.FogExp2(0xf8fafc, 0.003);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        // Spread particles across a wide area
        posArray[i] = (Math.random() - 0.5) * 50; 
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Material: Primary Blue (#1e3a8a)
    const material = new THREE.PointsMaterial({
        size: 0.04,
        color: 0x1e3a8a,
        transparent: true,
        opacity: 0.25, // Very subtle
        sizeAttenuation: true,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
        // Normalize mouse position
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      animationId = requestAnimationFrame(animate);
      
      // Gentle constant rotation
      particlesMesh.rotation.y = elapsedTime * 0.03;
      particlesMesh.rotation.x = elapsedTime * 0.01;

      // Mouse Parallax Effect (smooth lerp)
      // We rotate the entire particle system slightly based on mouse
      const targetRotX = mouseY * 0.1;
      const targetRotY = mouseX * 0.1;
      
      particlesMesh.rotation.x += 0.05 * (targetRotX - particlesMesh.rotation.x);
      particlesMesh.rotation.y += 0.05 * (targetRotY - particlesMesh.rotation.y);

      // Gentle wave motion for individual particles could be done here in vertex shader for perf,
      // but purely rotating the mesh is sufficient for "subtle ambient".

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Entrance Animation
    gsap.from(particlesMesh.material, { opacity: 0, duration: 1.5 });
    gsap.from(camera.position, { z: 2, duration: 1.5, ease: "power2.out" });

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationId);
        if (mountRef.current && renderer.domElement) {
            mountRef.current.removeChild(renderer.domElement);
        }
        renderer.dispose();
        particlesGeometry.dispose();
        material.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 -z-50 pointer-events-none bg-slate-50" />;
};