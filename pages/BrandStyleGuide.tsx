import React from 'react';
import { generateShades, cn } from '../lib/utils';
import { 
  Type, 
  Palette, 
  Shapes, 
  Circle, 
  Square, 
  Triangle, 
  Hexagon, 
  Star,
  Shield,
  Ghost
} from 'lucide-react';

const colors = [
  { name: 'Primary Red', hex: '#B91C1C', description: 'Action, Energy, Importance' },
  { name: 'Dark Interface', hex: '#1F2937', description: 'Text, Backgrounds, Nav' },
  { name: 'Light Gray', hex: '#E5E7EB', description: 'Borders, Subtlety' },
  { name: 'Surface White', hex: '#F5F5F4', description: 'Cards, Backgrounds' },
  { name: 'Accent Amber', hex: '#FBBF24', description: 'Warnings, Highlights' },
];

const ColorSwatch = ({ name, hex, description }: { name: string; hex: string; description: string }) => {
  const shades = generateShades(hex);
  
  return (
    <div className="group space-y-3 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300">
      <div className="flex justify-between items-end">
        <div>
            <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-[#B91C1C] transition-colors">{name}</h3>
            <p className="text-sm text-gray-500 font-sans">{description}</p>
        </div>
        <code className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-600 font-mono shadow-sm">{hex}</code>
      </div>
      
      {/* Visual Strip */}
      <div className="grid grid-cols-11 h-16 rounded-lg overflow-hidden shadow-sm ring-1 ring-black/5 group-hover:shadow-md transition-all duration-300">
        {Object.entries(shades).map(([key, value]) => (
            <div 
                key={key} 
                className="h-full flex flex-col items-center justify-end pb-1 group/shade relative cursor-pointer transition-transform hover:z-10 hover:scale-110"
                style={{ backgroundColor: value }}
                title={`${name}-${key}: ${value}`}
            >
                <span className={cn(
                    "text-[10px] font-mono opacity-0 group-hover/shade:opacity-100 transition-opacity absolute -top-8 px-2 py-1 rounded bg-gray-900 text-white shadow-lg pointer-events-none whitespace-nowrap z-20",
                )}>
                    {value}
                </span>
            </div>
        ))}
      </div>
    </div>
  );
};

export function BrandStyleGuide() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-red-50/80 via-amber-50/40 to-transparent rounded-[100%] blur-3xl -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">
        
        {/* Hero Section */}
        <div className="text-center space-y-6 relative">
          <div className="inline-block mb-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-700 text-xs font-bold tracking-widest uppercase">
            Design System v2.0
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-gray-900 tracking-tight">
            Brand <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#B91C1C] to-[#FBBF24]">Guidelines</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto font-sans font-light leading-relaxed">
              The fundamental elements that make up our digital visual language. 
              Prioritizing clarity, warmth, and bold hierarchy.
          </p>
        </div>

        {/* Typography Section */}
        <section className="space-y-10">
          <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-red-50 rounded-xl text-[#B91C1C]">
                <Type className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-gray-900">Typography</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
              {/* Primary Font */}
              <div className="group relative p-8 bg-gradient-to-br from-[#F5F5F4] to-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-100/20 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-red-100/40 transition-colors" />
                  
                  <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                          <span className="text-xs font-bold tracking-widest text-[#B91C1C] uppercase">Primary Typeface</span>
                          <span className="text-xs font-mono text-gray-500 bg-white px-2 py-1 rounded border border-gray-100">Display & Headings</span>
                      </div>
                      <div className="space-y-2">
                          <p className="text-7xl font-serif text-gray-900">Rokkitt</p>
                          <p className="text-lg text-gray-600 font-serif italic">The quick brown fox jumps over the lazy dog.</p>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pt-4">
                          <div className="text-center p-2 rounded hover:bg-white/50 transition-colors">
                              <p className="text-4xl font-serif font-light text-gray-800">Aa</p>
                              <p className="text-xs text-gray-500 mt-2 font-medium">Light 300</p>
                          </div>
                          <div className="text-center p-2 rounded hover:bg-white/50 transition-colors">
                              <p className="text-4xl font-serif font-normal text-gray-800">Aa</p>
                              <p className="text-xs text-gray-500 mt-2 font-medium">Regular 400</p>
                          </div>
                          <div className="text-center p-2 rounded hover:bg-white/50 transition-colors">
                              <p className="text-4xl font-serif font-bold text-gray-800">Aa</p>
                              <p className="text-xs text-gray-500 mt-2 font-medium">Bold 700</p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Secondary Font */}
              <div className="group relative p-8 bg-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-500">
                   <div className="absolute bottom-0 left-0 w-32 h-32 bg-gray-100/50 rounded-full blur-2xl -ml-10 -mb-10 group-hover:bg-gray-100 transition-colors" />
                  
                  <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                          <span className="text-xs font-bold tracking-widest text-[#1F2937] uppercase">Secondary Typeface</span>
                          <span className="text-xs font-mono text-gray-500 bg-gray-50 px-2 py-1 rounded border border-gray-100">Body & UI</span>
                      </div>
                      <div className="space-y-2">
                          <p className="text-7xl font-sans text-gray-900">Nunito</p>
                          <p className="text-lg text-gray-600 font-sans">The quick brown fox jumps over the lazy dog.</p>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pt-4">
                           <div className="text-center p-2 rounded hover:bg-gray-50 transition-colors">
                              <p className="text-4xl font-sans font-light text-gray-800">Aa</p>
                              <p className="text-xs text-gray-500 mt-2 font-medium">Light 300</p>
                          </div>
                          <div className="text-center p-2 rounded hover:bg-gray-50 transition-colors">
                              <p className="text-4xl font-sans font-normal text-gray-800">Aa</p>
                              <p className="text-xs text-gray-500 mt-2 font-medium">Regular 400</p>
                          </div>
                          <div className="text-center p-2 rounded hover:bg-gray-50 transition-colors">
                              <p className="text-4xl font-sans font-bold text-gray-800">Aa</p>
                              <p className="text-xs text-gray-500 mt-2 font-medium">Bold 700</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* Color Palette Section */}
        <section className="space-y-10">
          <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-red-50 rounded-xl text-[#B91C1C]">
                 <Palette className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-gray-900">Color Palette</h2>
          </div>
          
          <div className="grid gap-2">
              {colors.map((c) => (
                  <React.Fragment key={c.hex}>
                      <ColorSwatch name={c.name} hex={c.hex} description={c.description} />
                  </React.Fragment>
              ))}
          </div>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* Iconography Section */}
        <section className="space-y-10 pb-20">
          <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-red-50 rounded-xl text-[#B91C1C]">
                  <Shapes className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-gray-900">Iconography</h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-100/50 overflow-hidden">
              <div className="grid md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                  <div className="md:col-span-2 p-8 md:p-12 bg-gradient-to-b from-gray-50/50 to-white flex flex-col justify-center space-y-6">
                        <h3 className="text-2xl font-serif font-bold text-gray-900">Geometric Clarity</h3>
                        <p className="text-gray-600 leading-relaxed">
                            We use <strong>Lucide React</strong>. Icons should be clear, geometric, and consistent. 
                            They follow a 2px stroke width by default to match our typography weight.
                        </p>
                        <div className="flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
                            <span className="w-2 h-2 rounded-full bg-[#B91C1C]" />
                            <span>24px Standard Size</span>
                        </div>
                  </div>

                  <div className="md:col-span-3 p-8 md:p-12 bg-white">
                    <div className="grid grid-cols-2 gap-12">
                        {/* Outline Column */}
                        <div className="space-y-6">
                            <h4 className="font-serif font-bold text-center border-b border-gray-100 pb-4 text-gray-400 uppercase tracking-wider text-xs">Outline (Default)</h4>
                            <div className="grid grid-cols-3 gap-6 justify-items-center">
                                <Circle className="w-8 h-8 text-gray-700 hover:text-[#B91C1C] transition-colors duration-300" strokeWidth={1.5} />
                                <Square className="w-8 h-8 text-gray-700 hover:text-[#B91C1C] transition-colors duration-300" strokeWidth={1.5} />
                                <Triangle className="w-8 h-8 text-gray-700 hover:text-[#B91C1C] transition-colors duration-300" strokeWidth={1.5} />
                                <Hexagon className="w-8 h-8 text-gray-700 hover:text-[#B91C1C] transition-colors duration-300" strokeWidth={1.5} />
                                <Star className="w-8 h-8 text-gray-700 hover:text-[#B91C1C] transition-colors duration-300" strokeWidth={1.5} />
                                <Shield className="w-8 h-8 text-gray-700 hover:text-[#B91C1C] transition-colors duration-300" strokeWidth={1.5} />
                            </div>
                        </div>

                        {/* Solid Column */}
                        <div className="space-y-6">
                            <h4 className="font-serif font-bold text-center border-b border-gray-100 pb-4 text-[#B91C1C] uppercase tracking-wider text-xs">Solid (Active)</h4>
                            <div className="grid grid-cols-3 gap-6 justify-items-center">
                                <Circle className="w-8 h-8 text-[#B91C1C] fill-current drop-shadow-sm" />
                                <Square className="w-8 h-8 text-[#B91C1C] fill-current drop-shadow-sm" />
                                <Triangle className="w-8 h-8 text-[#B91C1C] fill-current drop-shadow-sm" />
                                <Hexagon className="w-8 h-8 text-[#B91C1C] fill-current drop-shadow-sm" />
                                <Star className="w-8 h-8 text-[#B91C1C] fill-current drop-shadow-sm" />
                                <Shield className="w-8 h-8 text-[#B91C1C] fill-current drop-shadow-sm" />
                            </div>
                        </div>
                    </div>
                  </div>
              </div>
              
               {/* Interactive Demo */}
               <div className="bg-gray-50 p-8 border-t border-gray-200 flex flex-col items-center text-center space-y-6">
                  <p className="text-sm font-mono text-gray-500">INTERACTIVE STATES</p>
                  <div className="flex gap-12">
                      <button className="flex flex-col items-center gap-3 group">
                          <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-200 group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                              <Ghost className="w-6 h-6 text-gray-500 group-hover:text-gray-800" />
                          </div>
                          <span className="text-xs font-bold text-gray-400 group-hover:text-gray-600">Inactive</span>
                      </button>
                      <button className="flex flex-col items-center gap-3 group">
                          <div className="p-4 bg-white rounded-2xl shadow-lg shadow-red-100 ring-2 ring-[#B91C1C] ring-offset-2 group-hover:-translate-y-1 transition-all duration-300">
                              <Ghost className="w-6 h-6 text-[#B91C1C] fill-current" />
                          </div>
                          <span className="text-xs font-bold text-[#B91C1C]">Active</span>
                      </button>
                  </div>
               </div>
          </div>
        </section>
      </div>
    </div>
  );
}