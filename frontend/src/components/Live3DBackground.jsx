// Live3DBackground.jsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

export default function Live3DBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        style={{ background: "transparent" }}
        camera={{ position: [0, 0, 6], fov: 60 }}
      >
        {/* Soft lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* Stars */}
        <Stars
          radius={120}
          depth={60}
          count={5000}
          factor={4}
          saturation={0}
          fade
        />

        {/* 3D Object */}
        <mesh rotation={[0.4, 0.4, 0.2]}>
          <icosahedronGeometry args={[1.6, 2]} />
          <meshStandardMaterial
            color="#7f5af0"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Slow auto rotate */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
