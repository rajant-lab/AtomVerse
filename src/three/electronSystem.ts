export interface ElectronShell {
  shellNumber: number;
  electronCount: number;
  radius: number;
}

export function getElectronShells(atomicNumber: number): ElectronShell[] {
  const shells: ElectronShell[] = [];
  let remainingElectrons = atomicNumber;
  
  // Simplified Bohr model shell capacities: 2, 8, 18, 32...
  const capacities = [2, 8, 18, 32, 50, 72, 98];
  
  for (let i = 0; i < capacities.length; i++) {
    if (remainingElectrons <= 0) break;
    
    const count = Math.min(remainingElectrons, capacities[i]);
    shells.push({
      shellNumber: i + 1,
      electronCount: count,
      radius: 1.5 + i * 1.2 // Incremental radius for shells
    });
    
    remainingElectrons -= count;
  }
  
  return shells;
}

export function getElectronInitialPositions(shell: ElectronShell): { x: number, y: number, z: number, angle: number, speed: number, tilt: number }[] {
  const electrons = [];
  const { electronCount, radius } = shell;
  
  // Random tilt for each shell to make it look 3D
  const shellTilt = (Math.random() - 0.5) * Math.PI * 0.5;
  const shellRotation = Math.random() * Math.PI * 2;

  for (let i = 0; i < electronCount; i++) {
    const angle = (i / electronCount) * Math.PI * 2;
    const speed = 0.5 + (1 / radius) * 2; // Inner electrons move faster
    
    electrons.push({
      x: Math.cos(angle) * radius,
      y: 0,
      z: Math.sin(angle) * radius,
      angle,
      speed,
      tilt: shellTilt
    });
  }
  
  return electrons;
}
