"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FontLoader } from "three/examples/jsm/loaders/FontLoader";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry";


export default function FallingCards() {
  const canvasRef = useRef();

  useEffect(() => {
    // -----------------------------------------------------------------------------------------------
    // scene set up
    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    const loader = new THREE.TextureLoader();


    // -----------------------------------------------------------------------------------------------
    // add cards to the scene
    const cardTextures = [
      'cards/hanafuda1.jpg',
      'cards/hanafuda2.jpg',
      'cards/hanafuda3.jpg',
      'cards/hanafuda4.jpg',
      'cards/hanafuda5.jpg',
      'cards/hanafuda6.jpg'
    ];

    const cards = []
    let position = 0

    for (let cardTexture of cardTextures) {
      const texture = loader.load(cardTexture);
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
      const geometry = new THREE.PlaneGeometry(1, 1.5);
      const card = new THREE.Mesh(geometry, material);
      card.position.set(0, position + 1, 0);
      card.userData = {
        targetRotationX: 0,
        targetRotationY: 0
      };
      position += 2;
      cards.push(card);
      scene.add(card);
    }
    position = 0.9;
    cardTextures.sort(() => Math.random() - 0.5);
    for (let cardTexture of cardTextures) {
      const texture = loader.load(cardTexture);
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
      const geometry = new THREE.PlaneGeometry(1, 1.5);
      const card = new THREE.Mesh(geometry, material);
      card.position.set(1.6, position + 1, 0);
      card.userData = {
        targetRotationX: 0,
        targetRotationY: 0
      };
      position += 2;
      cards.push(card);
      scene.add(card);
    }
    position = 0.6;
    cardTextures.sort(() => Math.random() - 0.5);
    for (let cardTexture of cardTextures) {
      const texture = loader.load(cardTexture);
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
      const geometry = new THREE.PlaneGeometry(1, 1.5);
      const card = new THREE.Mesh(geometry, material);
      card.position.set(-1.6, position + 1, 0);
      card.userData = {
        targetRotationX: 0,
        targetRotationY: 0
      };
      position += 2;
      cards.push(card);
      scene.add(card);
    }

    camera.position.z = 2;

    // -----------------------------------------------------------------------------------------------
    //

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredCard = null;

    window.addEventListener('mousemove', (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });


    // -----------------------------------------------------------------------------------------------
    // animate card falling and reposition them, update renderer

    const animate = () => {
      requestAnimationFrame(animate);
      cards.forEach(card => {
        card.position.y -= 0.005;
        if (card.position.y < -3) {
          card.position.y = 9.1;
        }
        // Smoothly interpolate rotation toward target
        card.rotation.x += (card.userData.targetRotationX - card.rotation.x) * 0.1; // ease factor
        card.rotation.y += (card.userData.targetRotationY - card.rotation.y) * 0.1;
      });
      // Raycast hover detection
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(cards);

      if (intersects.length > 0) {
        hoveredCard = intersects[0].object;

        const point = intersects[0].point;
        hoveredCard.worldToLocal(point);

        const cardWidth = 1;
        const cardHeight = 1.5;

        const xNorm = point.x / cardWidth;
        const yNorm = point.y / cardHeight;
        const tiltAmount = 0.5;

        // Set target rotation (tilt away from mouse)
        hoveredCard.userData.targetRotationX = -yNorm * tiltAmount;
        hoveredCard.userData.targetRotationY = xNorm * tiltAmount;
      } else {
        hoveredCard = null;
        // Reset target rotation for all cards
        cards.forEach(card => {
          card.userData.targetRotationX = 0;
          card.userData.targetRotationY = 0;
        });
      }
      renderer.render(scene, camera);
    };

    animate();

    // -----------------------------------------------------------------------------------------------
    // window resize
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
