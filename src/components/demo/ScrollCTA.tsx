import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';

interface ScrollCTAProps {
  onContactSales: () => void;
  scrollContainerId?: string; // If we want to track a specific container's scroll
}

export const ScrollCTA: React.FC<ScrollCTAProps> = ({ onContactSales, scrollContainerId }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasClosed, setHasClosed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // If user has explicitly closed it, don't show it again
      if (hasClosed) return;

      const element = scrollContainerId ? document.getElementById(scrollContainerId) : window;
      const scrollY = scrollContainerId && element ? (element as HTMLElement).scrollTop : window.scrollY;
      
      // Show CTA after scrolling ~300px
      if (scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const element = scrollContainerId ? document.getElementById(scrollContainerId) : window;
    
    if (element) {
      element.addEventListener('scroll', handleScroll, { passive: true });
    }
    
    return () => {
      if (element) {
        element.removeEventListener('scroll', handleScroll);
      }
    };
  }, [hasClosed, scrollContainerId]);

  if (!isVisible || hasClosed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-4 flex flex-col gap-3 max-w-sm relative">
        <button 
          onClick={() => setHasClosed(true)}
          className="absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Want to see Acrely in your warehouse?</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Get a personalized walkthrough of the platform.</p>
          </div>
        </div>
        <button 
          onClick={onContactSales}
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          Contact Sales <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
