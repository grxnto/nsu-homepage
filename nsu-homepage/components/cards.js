"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function FallingCards() {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const loader = new THREE.TextureLoader();
    const cardTextures = [
      'cards/hanafuda1.jpg',
      'cards/hanafuda2.jpg',
      'cards/hanafuda3.jpg'
    ]; // Add your Hanafuda card images here (put in public/cards/)

    const cards = [];
    const numCards = 40;

    for (let i = 0; i < numCards; i++) {
      const texture = loader.load(cardTextures[Math.floor(Math.random() * cardTextures.length)]);
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
      const geometry = new THREE.PlaneGeometry(1, 1.5);
      const card = new THREE.Mesh(geometry, material);

      card.position.set(
        (Math.random() - 0.5) * 10,
        Math.random() * 10,
        Math.random() * 2
      );
      cards.push(card);
      scene.add(card);
    }

    camera.position.z = 5;

    const animate = () => {
      requestAnimationFrame(animate);
      cards.forEach(card => {
        card.position.y -= 0.03;
        card.rotation.z += 0.005;
        if (card.position.y < -5) {
          card.position.y = 10;
          card.position.x = (Math.random() - 0.5) * 10;
          card.position.z = Math.random() * 2;
        }
      });
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0 }} />;
}
