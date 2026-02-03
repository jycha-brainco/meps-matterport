import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

const ClientViewer = ({ modelId }) => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-50">
          <Loader2 className="w-12 h-12 text-white animate-spin" />
        </div>
      )}
      
      <iframe
        src={`https://my.matterport.com/show/?m=${modelId}&play=1`}
        className="w-full h-full border-0"
        allowFullScreen
        allow="xr-spatial-tracking"
        onLoad={() => setLoading(false)}
      />

      {/* Brand Overlay */}
      <a 
        href="https://mepsinternational.kr/Matterport"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 flex items-center gap-4 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-gray-100 transition-all hover:scale-105 active:scale-95 z-40 group"
      >
        <div className="flex flex-col text-right">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Official Partner</span>
          <span className="text-sm font-black text-gray-900 leading-tight">MEPS International</span>
          <span className="text-[10px] text-gray-500 font-medium">3D Space Service</span>
        </div>
        <div className="w-12 h-12 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 shadow-inner border border-gray-50">
          <img 
            src="https://cdn.imweb.me/thumbnail/20230607/1ccd84af5a767.png" 
            alt="MEPS Logo" 
            className="w-full h-full object-contain"
          />
        </div>
      </a>
    </div>
  );
};

export default ClientViewer;
