"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const BLOBS: { position: [number, number, number], color: string, scale: number, speed: number }[] = [
  { position: [-2, 1, -2], color: '#7C3AED', scale: 2.5, speed: 0.2 }, // Violet
  { position: [2, -1, -3], color: '#06B6D4', scale: 3.0, speed: 0.15 }, // Cyan
  { position: [0, -2, -1], color: '#EC4899', scale: 2.0, speed: 0.25 }, // Rose
];

export function AuroraBlobs() {
  const groupRef = useRef<THREE.Group>(null);
  const mousePosition = useRef({ x: 0, y: 0 });

  // Handle subtle mouse parallax
  useFrame(({ pointer, clock }) => {
    if (!groupRef.current) return;

    // Smoothly interpolate mouse position
    mousePosition.current.x = THREE.MathUtils.lerp(mousePosition.current.x, pointer.x, 0.05);
    mousePosition.current.y = THREE.MathUtils.lerp(mousePosition.current.y, pointer.y, 0.05);

    // Apply parallax (max ~20px effect)
    groupRef.current.position.x = mousePosition.current.x * 0.5;
    groupRef.current.position.y = mousePosition.current.y * 0.5;

    // Slowly rotate the entire group
    const elapsedTime = clock.getElapsedTime();
    groupRef.current.rotation.z = elapsedTime * 0.05;
  });

  return (
    <group ref={groupRef}>
      {BLOBS.map((blob, i) => (
        <AnimatedBlob key={i} {...blob} index={i} />
      ))}
    </group>
  );
}

type BlobProps = {
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
  index: number;
};

function AnimatedBlob({ position, color, scale, speed, index }: BlobProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Custom minimal shader for smooth gradient edge
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        // Distance from center
        float dist = distance(vUv, vec2(0.5));
        // Soft radial falloff
        float alpha = smoothstep(0.5, 0.0, dist);
        gl_FragColor = vec4(uColor, alpha * 0.4); // Very low base opacity
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending, // Additive blending for glow effect
  });

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime() * speed;

    // Slow, organic movement
    meshRef.current.position.x = position[0] + Math.sin(time + index * 1.5) * 1.5;
    meshRef.current.position.y = position[1] + Math.cos(time * 0.8 + index) * 1.5;

    // Subtle breathing scale
    const s = scale + Math.sin(time * 1.2) * 0.2;
    meshRef.current.scale.set(s, s, 1);
  });

  return (
    <mesh ref={meshRef} position={position} material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}