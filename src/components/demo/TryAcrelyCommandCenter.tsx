import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { ArrowDownToLine, Search, Scan, PackageCheck, Bot } from 'lucide-react';
import { ZetaIcon } from '../zeta/ZetaIcon';

export const TryAcrelyCommandCenter: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { startDemo, isActive, currentStep, goToStep } = useDemo();

  const handleAction = (action: string) => {
    switch (action) {
      case 'receive':
        if (!isActive) startDemo();
        else { goToStep('receiving'); onNavigate('receiving'); }
        break;
      case 'find':
        onNavigate('inventory');
        break;
      case 'pick':
        if (!isActive) { startDemo(); goToStep('picking'); }
        onNavigate('picking');
        break;
      case 'pack':
        if (!isActive) { startDemo(); goToStep('packing'); }
        onNavigate('packing');
        break;
      case 'zeta':
        const zetaBtn = document.querySelector('button[title="Ask Zeta AI"]') as HTMLButtonElement;
        if (zetaBtn) zetaBtn.click();
        break;
    }
  };

  return (
    <div className="bg-slate-900 dark:bg-slate-950 rounded-xl border border-slate-800 p-6 shadow-xl mb-6 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-32 bg-blue-500/10 blur-[100px] rounded-full"></div>
      <div className="relative z-10">
        <h3 className="text-lg font-semibold mb-4 text-slate-100 flex items-center gap-2">
          TRY ACRELY <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full">Guided Tour</span>
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          
          <button onClick={() => handleAction('receive')} className="text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-4 rounded-xl transition-all hover:border-blue-500/50 group">
            <div className="text-blue-400 mb-2 group-hover:scale-110 transition-transform"><ArrowDownToLine className="w-5 h-5"/></div>
            <div className="text-xs text-slate-400 font-medium mb-1">01</div>
            <div className="font-semibold text-sm mb-1 text-slate-200">Receive inventory</div>
            <div className="text-xs text-slate-500">Process a purchase order.</div>
          </button>

          <button onClick={() => handleAction('find')} className="text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-4 rounded-xl transition-all hover:border-blue-500/50 group">
            <div className="text-indigo-400 mb-2 group-hover:scale-110 transition-transform"><Search className="w-5 h-5"/></div>
            <div className="text-xs text-slate-400 font-medium mb-1">02</div>
            <div className="font-semibold text-sm mb-1 text-slate-200">Find inventory</div>
            <div className="text-xs text-slate-500">Locate stock instantly.</div>
          </button>

          <button onClick={() => handleAction('pick')} className="text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-4 rounded-xl transition-all hover:border-blue-500/50 group">
            <div className="text-amber-400 mb-2 group-hover:scale-110 transition-transform"><Scan className="w-5 h-5"/></div>
            <div className="text-xs text-slate-400 font-medium mb-1">03</div>
            <div className="font-semibold text-sm mb-1 text-slate-200">Pick an order</div>
            <div className="text-xs text-slate-500">Complete a guided pick.</div>
          </button>

          <button onClick={() => handleAction('pack')} className="text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-4 rounded-xl transition-all hover:border-blue-500/50 group">
            <div className="text-emerald-400 mb-2 group-hover:scale-110 transition-transform"><PackageCheck className="w-5 h-5"/></div>
            <div className="text-xs text-slate-400 font-medium mb-1">04</div>
            <div className="font-semibold text-sm mb-1 text-slate-200">Pack & dispatch</div>
            <div className="text-xs text-slate-500">Finish an order.</div>
          </button>

          <button onClick={() => handleAction('zeta')} className="text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 p-4 rounded-xl transition-all hover:border-blue-500/50 group">
            <div className="text-purple-400 mb-2 group-hover:scale-110 transition-transform"><ZetaIcon className="w-5 h-5"/></div>
            <div className="text-xs text-slate-400 font-medium mb-1">05</div>
            <div className="font-semibold text-sm mb-1 text-slate-200">Ask Zeta</div>
            <div className="text-xs text-slate-500">Explore the AI preview.</div>
          </button>

        </div>
      </div>
    </div>
  );
};
