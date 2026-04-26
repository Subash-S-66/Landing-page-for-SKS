"use client";

import { Canvas } from '@react-three/fiber';
import { AuroraBlobs } from './AuroraBlobs';

export function Scene() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]} // Support high-DPI displays without destroying performance
        gl={{ antialias: false, alpha: true }} // Alpha true for transparency, antialias false for performance
      >
        <AuroraBlobs />
      </Canvas>
    </div>
  );
}