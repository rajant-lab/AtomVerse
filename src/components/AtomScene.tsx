import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Stars, PerspectiveCamera, Html, Text } from '@react-three/drei';
import * as THREE from 'three';
import { buildNucleus } from '../three/nucleusBuilder';
import { getElectronShells, getElectronInitialPositions } from '../three/electronSystem';
import { PostProcessing } from '../three/postprocessing';

interface AtomSceneProps {
  atomicNumber: number;
  mode: 'bohr' | 'quantum';
  showLabels: boolean;
}

const Nucleus = ({ atomicNumber, showLabels }: { atomicNumber: number, showLabels: boolean }) => {
  const particles = useMemo(() => buildNucleus(atomicNumber), [atomicNumber]);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial 
            color={p.type === 'proton' ? '#ff4d4d' : '#4d79ff'} 
            emissive={p.type === 'proton' ? '#ff0000' : '#0000ff'}
            emissiveIntensity={2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      ))}
      {showLabels && (
        <Html position={[0, 0.5, 0]} center>
          <div className="px-2 py-1 bg-black/60 backdrop-blur-sm border border-white/20 rounded text-[10px] text-white whitespace-nowrap pointer-events-none uppercase tracking-widest font-bold">
            Nucleus
          </div>
        </Html>
      )}
    </group>
  );
};

const Electron = ({ shell, index, mode, showLabels }: { shell: any, index: number, mode: 'bohr' | 'quantum', showLabels: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  
  const initial = useMemo(() => {
    const positions = getElectronInitialPositions(shell);
    return positions[index];
  }, [shell, index]);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += initial.speed * 0.01;
    }
    if (meshRef.current) {
      // Subtle pulse
      const s = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.1;
      meshRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group rotation={[initial.tilt, 0, 0]}>
      <group ref={orbitRef}>
        <mesh ref={meshRef} position={[initial.x, 0, initial.z]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial 
            color="#00ffff" 
            emissive="#00ffff" 
            emissiveIntensity={4}
          />
          {showLabels && index === 0 && (
            <Html position={[0, 0.15, 0]} center>
              <div className="px-1.5 py-0.5 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/40 rounded text-[8px] text-cyan-300 whitespace-nowrap pointer-events-none uppercase font-bold">
                e⁻
              </div>
            </Html>
          )}
        </mesh>
      </group>
      
      {mode === 'bohr' && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[shell.radius - 0.01, shell.radius + 0.01, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.05} side={THREE.DoubleSide} />
        </mesh>
      )}

      {mode === 'quantum' && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[shell.radius - 0.3, shell.radius + 0.3, 64]} />
          <meshBasicMaterial 
            color="#00ffff" 
            transparent 
            opacity={0.02} 
            side={THREE.DoubleSide} 
          />
        </mesh>
      )}
    </group>
  );
};

const Atom = ({ atomicNumber, mode, showLabels }: { atomicNumber: number, mode: 'bohr' | 'quantum', showLabels: boolean }) => {
  const shells = useMemo(() => getElectronShells(atomicNumber), [atomicNumber]);

  return (
    <group>
      <Nucleus atomicNumber={atomicNumber} showLabels={showLabels} />
      {shells.map((shell) => (
        <group key={shell.shellNumber}>
          {Array.from({ length: shell.electronCount }).map((_, i) => (
            <Electron key={i} shell={shell} index={i} mode={mode} showLabels={showLabels} />
          ))}
        </group>
      ))}
    </group>
  );
};

export const AtomScene: React.FC<AtomSceneProps> = ({ atomicNumber, mode, showLabels }) => {
  return (
    <div className="w-full h-full bg-[#050505]">
      <Canvas shadows gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <OrbitControls 
          enableDamping 
          dampingFactor={0.05} 
          minDistance={2} 
          maxDistance={20}
          makeDefault
        />
        
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 10, 25]} />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4d79ff" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <Atom atomicNumber={atomicNumber} mode={mode} showLabels={showLabels} />
        </Float>

        <PostProcessing />
      </Canvas>
    </div>
  );
};
