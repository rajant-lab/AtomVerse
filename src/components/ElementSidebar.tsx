import React, { useState } from 'react';
import { Search, Info } from 'lucide-react';
import periodicData from '../data/periodicTable.json';
import { motion, AnimatePresence } from 'motion/react';

interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  config: string;
  fact: string;
}

interface ElementSidebarProps {
  selectedElement: Element;
  onSelectElement: (element: Element) => void;
}

export const ElementSidebar: React.FC<ElementSidebarProps> = ({ selectedElement, onSelectElement }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredElements = periodicData.filter(el => 
    el.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    el.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    el.number.toString().includes(searchTerm)
  );

  return (
    <div className="w-80 h-full bg-[#0a0a0a] border-r border-white/10 flex flex-col overflow-hidden">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full border-2 border-white animate-pulse" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-white">ATOMVERSE</h1>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search element..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6 custom-scrollbar">
        <div className="space-y-2">
          {filteredElements.map((element) => (
            <button
              key={element.number}
              onClick={() => onSelectElement(element)}
              className={`w-full group relative flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${
                selectedElement.number === element.number 
                ? 'bg-indigo-600/20 border border-indigo-500/50' 
                : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className={`w-12 h-12 flex flex-col items-center justify-center rounded-lg font-mono ${
                selectedElement.number === element.number ? 'bg-indigo-600 text-white' : 'bg-white/10 text-white/60 group-hover:bg-white/20 group-hover:text-white'
              }`}>
                <span className="text-xs leading-none opacity-60">{element.number}</span>
                <span className="text-lg font-bold leading-none">{element.symbol}</span>
              </div>
              
              <div className="flex flex-col items-start">
                <span className="text-sm font-medium text-white">{element.name}</span>
                <span className="text-xs text-white/40">{element.mass} u</span>
              </div>

              {selectedElement.number === element.number && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute right-3 w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
