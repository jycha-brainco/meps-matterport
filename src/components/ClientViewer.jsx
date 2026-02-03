import React, { useState } from 'react';
import { Loader2, ArrowLeft } from 'lucide-react';
import { CONFIG } from '../config';

const ClientViewer = ({ modelId, onBack }) => {
  const [loading, setLoading] = useState(true);

  // Requirement: https://my.matterport.com/show/?m={ID}&play=1&brand=0&title=0&qs=1
  const iframeUrl = `https://my.matterport.com/show/?m=${modelId}&play=1&brand=0&title=0&qs=1`;

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden">
      {/* Loading Spinner */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-50">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
          <p className="text-white/50 text-xs font-bold uppercase tracking-[0.3em]">Loading 3D Space</p>
        </div>
      )}
      
      {/* Back Button (Admin context only, but useful for preview) */}
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 z-30 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all active:scale-90 border border-white/10 group"
        title="Go Back"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Matterport Iframe */}
      <iframe
        src={iframeUrl}
        className="w-full h-full border-0"
        allowFullScreen
        allow="xr-spatial-tracking"
        onLoad={() => setLoading(false)}
      />

      {/* Brand Overlay (Crucial Requirement) */}
      <a 
        href={CONFIG.HOME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 flex items-center gap-4 bg-white p-4 rounded-2xl shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] z-20 border border-slate-100 group"
      >
        <div className="flex flex-col text-right">
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wider mb-0.5">Official Partner</span>
          <span className="text-sm font-black text-slate-900 leading-none mb-1">Provided by {CONFIG.COMPANY_NAME}</span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Official Partner 3D Space Service</span>
        </div>
        <div className="w-12 h-12 flex items-center justify-center">
          <img 
            src={CONFIG.LOGO_URL} 
            alt={CONFIG.COMPANY_NAME} 
            className="w-full h-full object-contain"
          />
        </div>
      </a>
    </div>
  );
};

export default ClientViewer;
