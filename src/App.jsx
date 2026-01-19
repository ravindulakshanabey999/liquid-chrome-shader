import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

// ------------------------------------------------------------------
// COMPONENT: Fluid Interactive Core
// ------------------------------------------------------------------
function LiquidBlob() {
  const meshRef = useRef();

  // Mouse Interaction Logic (Hover Physics)
  useFrame((state) => {
    if (!meshRef.current) return;

    // 1. Get Mouse Position
    const { x, y } = state.mouse;

    // 2. SMOOTH PHYSICS
    // Keep the "Wide Range" movement (2.5) but make it smooth (lerp 0.4)
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, y * 2.5, 0.4);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, x * 2.5, 0.4);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1, 100, 200]} scale={2.2}>
        <MeshDistortMaterial
          attach="material"
          // --- UPDATED FOR PORTFOLIO ---
          color="#E8E8E8"    // Silver/Chrome (Replaced Yellow)
          distort={0.45}     // Slightly more fluidity for showing off
          speed={2}          // Active movement
          roughness={0.02}   // Ultra-polished glass/metal look
          metalness={1.0}    // Full reflection
        />
      </Sphere>
    </Float>
  );
}

// ------------------------------------------------------------------
// MAIN APP COMPONENT
// ------------------------------------------------------------------
export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#050505', overflow: 'hidden' }}>
      
      {/* 3D SCENE CANVAS */}
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 45 }}>
        <Suspense fallback={null}>
          
          {/* Lighting: Cool & Sharp for Portfolio */}
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} />
          {/* Added a subtle blue rim light for "Tech" feel */}
          <pointLight position={[-10, -10, -10]} intensity={2} color="#4c8bf5" />
          
          {/* Environment: Studio setting for best reflections */}
          <Environment preset="studio" />
          
          <LiquidBlob />
          
        </Suspense>
      </Canvas>

      {/* HTML OVERLAY (Rebranded) */}
      <div style={{
        position: 'absolute', 
        top: '50%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)', 
        color: 'white', 
        fontFamily: "'Inter', sans-serif", 
        pointerEvents: 'none', 
        textAlign: 'center',
        zIndex: 10
      }}>
        <h1 style={{ 
          margin: 0, 
          fontSize: 'clamp(3rem, 8vw, 6rem)', 
          letterSpacing: '-0.05em', 
          fontWeight: '800',
          // Changed to a sleek silver gradient
          background: 'linear-gradient(to bottom right, #ffffff, #888888)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          LIQUID CHROME
        </h1>
        <p style={{ 
          margin: '10px 0 0 0', 
          opacity: 0.7, 
          fontSize: '1rem', 
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontWeight: '300'
        }}>
          Interactive WebGL Experience
        </p>
      </div>

    </div>
  );
}