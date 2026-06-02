import React, { useState, useCallback } from 'react';
import { ElementSidebar } from './components/ElementSidebar';
import { AtomScene } from './components/AtomScene';
import { InfoOverlay } from './components/InfoOverlay';
import periodicData from './data/periodicTable.json';

interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  config: string;
  fact: string;
}

export default function App() {
  const [selectedElement, setSelectedElement] = useState<Element>(periodicData[0]);
  const [mode, setMode] = useState<'bohr' | 'quantum'>('bohr');
  const [showLabels, setShowLabels] = useState(true);

  const handleSelectElement = useCallback((element: Element) => {
    setSelectedElement(element);
  }, []);

  const toggleMode = useCallback(() => {
    setMode(prev => prev === 'bohr' ? 'quantum' : 'bohr');
  }, []);

  const toggleLabels = useCallback(() => {
    setShowLabels(prev => !prev);
  }, []);

  const resetView = useCallback(() => {
    // This is handled by OrbitControls makeDefault and key changes if needed,
    // but for now we'll just force a re-render of the scene if we wanted a hard reset.
    // However, OrbitControls usually handles its own state.
    // We can just trigger a small state change to notify components if needed.
    window.location.reload(); // Simple hard reset for view
  }, []);

  return (
    <div className="flex h-screen w-screen bg-black overflow-hidden font-sans selection:bg-indigo-500/30">
      <ElementSidebar 
        selectedElement={selectedElement} 
        onSelectElement={handleSelectElement} 
      />
      
      <main className="relative flex-1 h-full overflow-hidden">
        <AtomScene 
          atomicNumber={selectedElement.number} 
          mode={mode}
          showLabels={showLabels}
        />
        
        <InfoOverlay 
          element={selectedElement} 
          mode={mode}
          onToggleMode={toggleMode}
          onReset={resetView}
          onToggleLabels={toggleLabels}
          showLabels={showLabels}
        />

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
      </main>
    </div>
  );
}
