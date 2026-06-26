import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

const NeuralNetwork = () => {
  const groupRef = useRef();

  // Generate random points on a sphere
  const { points, lines } = useMemo(() => {
    const pts = [];
    const radius = 2;
    const count = 60; // Number of nodes

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      pts.push(new THREE.Vector3(x, y, z));
    }

    // Connect close points
    const lns = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.4) {
          lns.push([pts[i], pts[j]]);
        }
      }
    }

    return { points: pts, lines: lns };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
      groupRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {points.map((pos, i) => (
        <mesh key={`node-${i}`} position={pos}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#FFC801" transparent opacity={0.8} />
        </mesh>
      ))}

      {/* Connections */}
      {lines.map((pts, i) => (
        <Line
          key={`line-${i}`}
          points={pts}
          color="#114C5A"
          lineWidth={1}
          transparent
          opacity={0.4}
        />
      ))}
      
      {/* Inner glow core */}
      <Sphere args={[1.5, 32, 32]}>
        <meshBasicMaterial color="#114C5A" transparent opacity={0.1} wireframe />
      </Sphere>
    </group>
  );
};

const NeuralSphere = () => {
  return (
    <section id="neural-sphere" aria-label="3D Neural Network" className="relative w-full h-[60vh] min-h-[400px] overflow-hidden bg-primary py-20 flex items-center justify-center">
      
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,1,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center opacity-80 mix-blend-screen">
        <h2 className="heading-section text-4xl sm:text-6xl text-light/10 font-bold tracking-[0.2em] uppercase">
          AI Core
        </h2>
      </div>

      <div className="w-full h-full max-w-4xl mx-auto z-20 cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <fog attach="fog" args={['#172B36', 3, 8]} />
          <NeuralNetwork />
        </Canvas>
      </div>
      
    </section>
  );
};

export default NeuralSphere;
