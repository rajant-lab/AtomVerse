import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Zap, Database, Atom } from 'lucide-react';

interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  config: string;
  fact: string;
}

interface InfoOverlayProps {
  element: Element;
  mode: 'bohr' | 'quantum';
  onToggleMode: () => void;
  onReset: () => void;
  onToggleLabels: () => void;
  showLabels: boolean;
}

export const InfoOverlay: React.FC<InfoOverlayProps> = ({ 
  element, 
  mode, 
  onToggleMode, 
  onReset,
  onToggleLabels,
  showLabels
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none p-8 flex flex-col justify-between">
      {/* Top Right Controls */}
      <div className="flex justify-end gap-3 pointer-events-auto">
        <button 
          onClick={onToggleMode}
          className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-xs font-medium text-white hover:bg-white/10 transition-colors flex items-center gap-2"
        >
          {mode === 'bohr' ? <Zap className="w-3 h-3" /> : <Atom className="w-3 h-3" />}
          {mode === 'bohr' ? 'Quantum Cloud Mode' : 'Bohr Orbit Mode'}
        </button>
        <button 
          onClick={onToggleLabels}
          className={`px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-xs font-medium text-white hover:bg-white/10 transition-colors ${showLabels ? 'text-indigo-400 border-indigo-500/30' : ''}`}
        >
          {showLabels ? 'Hide Labels' : 'Show Labels'}
        </button>
        <button 
          onClick={onReset}
          className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-xs font-medium text-white hover:bg-white/10 transition-colors"
        >
          Reset View
        </button>
      </div>

      {/* Bottom Info Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={element.number}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 pointer-events-auto shadow-2xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-baseline gap-2">
                <h2 className="text-4xl font-bold text-white tracking-tight">{element.name}</h2>
                <span className="text-xl text-white/40 font-mono">{element.symbol}</span>
              </div>
              <p className="text-xs text-white/40 mt-1 uppercase tracking-widest font-medium">Atomic Number: {element.number}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
              <Database className="w-6 h-6 text-indigo-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
              <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Atomic Mass</p>
              <p className="text-sm font-mono text-white">{element.mass} u</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
              <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Electron Config</p>
              <p className="text-sm font-mono text-white">{element.config}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-400">
              <Info className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Scientific Fact</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed italic">
              "{element.fact}"
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
