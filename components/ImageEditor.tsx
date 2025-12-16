import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, Terminal, ChevronRight } from 'lucide-react';
import { editImageWithGemini } from '../services/geminiService';
import { LoadingState } from '../types';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simulated log generation
  useEffect(() => {
    if (status === LoadingState.GENERATING) {
      setLogs([]);
      const messages = [
        "INITIALIZING_GEMINI_2.5_FLASH...",
        "ANALYZING_TENSOR_ARRAYS...",
        "DECONSTRUCTING_PIXEL_DATA...",
        "APPLYING_SEMANTIC_TRANSFORM...",
        "RENDERING_OUTPUT_BUFFER..."
      ];
      let i = 0;
      const interval = setInterval(() => {
        if (i < messages.length) {
          setLogs(prev => [...prev, `> ${messages[i]}`]);
          i++;
        } else {
          clearInterval(interval);
        }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("ERR: FILE_SIZE_EXCEEDED_5MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
        setError(null);
        setStatus(LoadingState.IDLE);
        setLogs([]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt.trim()) return;
    
    setStatus(LoadingState.GENERATING);
    setError(null);
    
    try {
      const result = await editImageWithGemini(image, prompt);
      setEditedImage(result);
      setStatus(LoadingState.SUCCESS);
    } catch (err: any) {
      setError(err.message || "ERR: PROCESS_FAILED");
      setStatus(LoadingState.ERROR);
    }
  };

  const reset = () => {
    setImage(null);
    setEditedImage(null);
    setPrompt('');
    setStatus(LoadingState.IDLE);
    setError(null);
    setLogs([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-6xl mx-auto font-mono">
      {/* Terminal Window Header */}
      <div className="border border-white/20 bg-black p-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Terminal className="w-4 h-4 text-yellow-500" />
          <span className="text-xs text-white tracking-widest uppercase">root@gemini-2.5-flash:~</span>
        </div>
        <div className="flex space-x-1.5">
          <div className="w-2.5 h-2.5 border border-white/20 hover:bg-white/20 transition-colors"></div>
          <div className="w-2.5 h-2.5 border border-white/20 hover:bg-white/20 transition-colors"></div>
          <div className="w-2.5 h-2.5 bg-yellow-500 border border-yellow-500"></div>
        </div>
      </div>

      {/* Main Terminal Body */}
      <div className="border-x border-b border-white/20 bg-black min-h-[600px] flex flex-col relative">
        
        {/* Intro Text */}
        {!image && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 pointer-events-none z-0 opacity-50">
             <div className="text-center space-y-4">
               <h3 className="text-4xl font-serif text-white">Reality Editor</h3>
               <p className="text-slate-500 text-xs uppercase tracking-[0.2em]">
                 Awaiting Input Signal
               </p>
             </div>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 p-8 z-10 flex flex-col">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 border border-dashed border-white/10 hover:border-yellow-500 hover:bg-white/[0.02] transition-all duration-300 flex flex-col items-center justify-center cursor-pointer group"
            >
              <div className="w-16 h-16 border border-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-black">
                <Upload className="w-6 h-6 text-white group-hover:text-yellow-500" />
              </div>
              <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-widest">[ UPLOAD_SOURCE_IMAGE ]</h4>
              <p className="text-slate-600 text-xs font-mono">.JPG .PNG / MAX 5MB</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              {error && (
                <div className="mt-8 text-red-500 text-xs border border-red-500/50 p-2 bg-red-500/10">
                  {`>> FATAL: ${error}`}
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-8">
              {/* Image Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                
                {/* Input View */}
                <div className="relative border border-white/20 bg-[#050505] p-2 flex flex-col">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-2 px-2">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">INPUT_BUFFER.RAW</span>
                    <button onClick={reset} className="text-slate-500 hover:text-red-500 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                     <img src={image} alt="Original" className="max-w-full max-h-full object-contain" />
                  </div>
                </div>

                {/* Output View / Log View */}
                <div className="relative border border-white/20 bg-[#050505] p-2 flex flex-col min-h-[300px]">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-2 px-2">
                    <span className="text-[10px] text-yellow-500 uppercase tracking-widest">OUTPUT_RENDER.PNG</span>
                    {status === LoadingState.GENERATING && <div className="w-2 h-2 bg-yellow-500 animate-pulse"></div>}
                  </div>
                  
                  <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black">
                    {status === LoadingState.GENERATING ? (
                      <div className="w-full h-full p-4 font-mono text-xs text-green-500 flex flex-col justify-end items-start space-y-2">
                        {logs.map((log, i) => (
                          <div key={i} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                            {log}
                          </div>
                        ))}
                        <div className="flex items-center space-x-2 mt-4 text-white">
                          <div className="w-2 h-4 bg-white cursor-blink"></div>
                        </div>
                      </div>
                    ) : editedImage ? (
                      <img src={editedImage} alt="Edited" className="max-w-full max-h-full object-contain" />
                    ) : (
                      <div className="text-slate-700 text-xs uppercase tracking-widest flex items-center">
                         AWAITING_EXECUTION <span className="w-2 h-4 bg-slate-700 ml-2 animate-pulse"></span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* CLI Input */}
              <div className="mt-auto">
                <div className="border border-white/20 bg-black flex items-center p-4 focus-within:border-yellow-500 transition-colors group">
                  <ChevronRight className="w-5 h-5 text-yellow-500 mr-2" />
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter command (e.g., 'make it cyberpunk', 'remove background')..."
                    className="flex-1 bg-transparent border-none text-white placeholder-slate-600 focus:outline-none focus:ring-0 font-mono text-sm"
                    onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
                    autoFocus
                  />
                  <div className="w-2.5 h-5 bg-yellow-500 cursor-blink ml-1 opacity-50 group-focus-within:opacity-100"></div>
                  <button
                    onClick={handleEdit}
                    disabled={!prompt.trim() || status === LoadingState.GENERATING}
                    className="ml-4 px-6 py-2 border border-white/20 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === LoadingState.GENERATING ? 'PROCESSING' : 'RUN'}
                  </button>
                </div>
                {error && (
                   <div className="mt-2 text-red-500 text-xs font-mono">{`>> ERROR: ${error}`}</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;