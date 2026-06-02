import * as THREE from 'three';

export interface Particle {
  position: THREE.Vector3;
  type: 'proton' | 'neutron';
}

export function buildNucleus(atomicNumber: number): Particle[] {
  const particles: Particle[] = [];
  const totalParticles = atomicNumber * 2; // Simplified: equal protons and neutrons for stability in visualization
  
  // Golden spiral or Fibonacci sphere for even distribution
  const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle in radians

  for (let i = 0; i < totalParticles; i++) {
    const y = 1 - (i / (totalParticles - 1)) * 2; // y goes from 1 to -1
    const radius = Math.sqrt(1 - y * y); // radius at y

    const theta = phi * i; // golden angle increment

    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;

    // Scale the nucleus based on particle count
    const scale = 0.2 + (Math.pow(totalParticles, 1/3) * 0.1);
    const pos = new THREE.Vector3(x * scale, y * scale, z * scale);
    
    // Add some randomness to make it look like a cluster
    pos.add(new THREE.Vector3(
      (Math.random() - 0.5) * 0.05,
      (Math.random() - 0.5) * 0.05,
      (Math.random() - 0.5) * 0.05
    ));

    particles.push({
      position: pos,
      type: i < atomicNumber ? 'proton' : 'neutron'
    });
  }

  return particles;
}
