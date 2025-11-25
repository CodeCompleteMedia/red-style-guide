import React, { useState } from 'react';
import { BrandStyleGuide } from './pages/BrandStyleGuide';
import { ComponentLibrary } from './pages/ComponentLibrary';
import { Palette, Box } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'brand' | 'components'>('brand');

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-red-100 selection:text-red-900">
      {/* Top Navigation with Glassmorphism */}
      <nav className="h-16 border-b border-gray-200/60 bg-white/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between transition-all duration-300">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#B91C1C] to-[#ef4444] rounded-lg flex items-center justify-center shadow-lg shadow-red-900/20">
             <span className="text-white font-serif font-bold text-xl">R</span>
          </div>
          <span className="font-serif font-bold text-xl tracking-tight text-gray-900">
            Red<span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-gray-400">Design</span>
          </span>
        </div>
        
        <div className="flex bg-gray-100/50 p-1 rounded-xl border border-gray-200/50">
          <button
            onClick={() => setCurrentPage('brand')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-300",
              currentPage === 'brand' 
                ? "bg-white text-[#B91C1C] shadow-sm ring-1 ring-black/5" 
                : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
            )}
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">Style Guide</span>
          </button>
          <button
            onClick={() => setCurrentPage('components')}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-300",
              currentPage === 'components' 
                ? "bg-white text-[#B91C1C] shadow-sm ring-1 ring-black/5" 
                : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
            )}
          >
            <Box className="w-4 h-4" />
            <span className="hidden sm:inline">Components</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 relative">
        {currentPage === 'brand' ? <BrandStyleGuide /> : <ComponentLibrary />}
      </div>
    </div>
  );
}