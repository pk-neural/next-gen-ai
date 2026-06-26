import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

const LogoGeometry = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Continuous slow 360 rotation
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Abstract AI Core Shape - TorusKnot represents interconnected neural paths */}
      <mesh castShadow receiveShadow scale={1.2}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshTransmissionMaterial
          backside
          backsideThickness={5}
          thickness={2}
          roughness={0.1}
          transmission={1}
          ior={1.5}
          chromaticAberration={0.04}
          anisotropy={0.3}
          color="#FFC801"
        />
      </mesh>
      
      {/* Inner glowing sphere */}
      <mesh scale={0.7}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#FFC801" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

const ThreeLogo = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0 h-[400px]" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#FFC801" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#114C5A" />
        
        <Float
          speed={2} // Animation speed
          rotationIntensity={0.5} // XYZ rotation intensity
          floatIntensity={1} // Up/down float intensity
          floatingRange={[-0.1, 0.1]}
        >
          <LogoGeometry />
        </Float>

        <Environment preset="city" />
        
        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.4}
          scale={10}
          blur={2.5}
          far={4}
          color="#FFC801"
        />
      </Canvas>
    </div>
  );
};

export default ThreeLogo;
