import React from 'react';
import { ArrowRight, Info } from 'lucide-react';

interface DemoBannerProps {
  onContactSales: () => void;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({ onContactSales }) => {
  return (
    <div className="bg-slate-900 text-white px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 shrink-0 z-50 relative border-b border-slate-800">
      <div className="flex items-center gap-2 text-sm">
        <Info className="w-4 h-4 text-blue-400 shrink-0" />
        <span className="font-semibold tracking-wide text-xs sm:text-sm">ACRELY WMS &middot; DEMO ENVIRONMENT</span>
        <span className="hidden sm:inline text-slate-400">&mdash;</span>
        <span className="hidden md:inline text-slate-300 text-xs sm:text-sm">Explore the product using sample warehouse data.</span>
      </div>
      <button 
        onClick={onContactSales}
        className="text-xs sm:text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 whitespace-nowrap"
      >
        Contact Sales <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
