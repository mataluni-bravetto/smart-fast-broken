import React, { useState, useRef } from 'react';
import { RegistrationCard, WebinarDetails, FAQ } from './components/WebinarComponents';
import ImageEditor from './components/ImageEditor';

const App: React.FC = () => {
  const [showDemo, setShowDemo] = useState(false);
  const demoRef = useRef<HTMLDivElement>(null);

  const handleUnlockDemo = () => {
    setShowDemo(true);
    setTimeout(() => {
      demoRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen relative bg-black text-white overflow-x-hidden">
      {/* Engineering Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] z-0" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/95 backdrop-blur-none">
         <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
           <div className="text-white font-serif font-bold text-2xl tracking-tighter">
             PATTERN<span className="text-yellow-500">BREAKER</span>_0.1
           </div>
           <div className="hidden md:flex items-center space-x-6 border-l border-white/10 pl-6 h-full">
             <div className="flex flex-col items-end">
                <span className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">System Status</span>
                <span className="text-green-500 text-xs font-mono tracking-widest uppercase">Live Signal</span>
             </div>
             <div className="h-2 w-2 bg-green-500 rounded-none animate-pulse"></div>
           </div>
         </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 pt-48 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Left: Manifesto */}
          <div className="space-y-16">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-2 h-2 bg-yellow-500"></div>
                <p className="text-yellow-500 font-mono text-xs uppercase tracking-[0.2em]">Debug Reality // Init Sequence</p>
              </div>
              <h1 className="text-7xl md:text-9xl font-serif text-white leading-[0.85] tracking-tighter">
                SMART.<br />
                FAST.<br />
                <span className="text-transparent stroke-white animate-flicker" style={{ WebkitTextStroke: '1px white' }}>BROKEN.</span>
              </h1>
            </div>
            
            <div className="space-y-8 max-w-lg">
              <div className="border-l-2 border-yellow-500 pl-6 py-1">
                <p className="font-mono text-xs text-yellow-500 mb-2 uppercase">// THE LOOP DETECTED</p>
                <p className="text-slate-300 text-xl font-light leading-relaxed">
                  You ask. It answers. You doubt. You ask again.<br/>
                  The efficiency paradox.
                </p>
              </div>
              <p className="text-white text-2xl font-serif italic pr-8">
                "We are drowning in answers but starving for truth."
              </p>
            </div>
          </div>

          {/* Right: Interaction */}
          <div className="w-full lg:mt-24">
            <RegistrationCard onRegister={handleUnlockDemo} />
          </div>

        </div>
      </main>

      {/* Demo Section */}
      <div ref={demoRef} className={`transition-all duration-1000 ease-out ${showDemo ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 h-0 overflow-hidden'}`}>
        {showDemo && (
          <section className="py-32 border-t border-white/10 bg-black relative z-10">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 border border-white/10 py-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Secure Environment</span>
             </div>
             <div className="container mx-auto px-6">
                <ImageEditor />
             </div>
          </section>
        )}
      </div>

      {/* Details Section */}
      <WebinarDetails />

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <footer className="py-16 text-center border-t border-white/10 relative z-10 bg-black">
        <p className="text-slate-700 text-[10px] font-mono uppercase tracking-[0.3em]">
          PatternBreaker v1.0 &copy; 2025 // Zero State // End of Line
        </p>
      </footer>
    </div>
  );
};

export default App;