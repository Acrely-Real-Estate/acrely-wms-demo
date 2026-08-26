import React from 'react';
import { useDemo, DemoStep } from '../../context/DemoContext';
import { Check, CircleDot, Circle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STEPS: { id: DemoStep; label: string }[] = [
  { id: 'receiving', label: 'Receiving' },
  { id: 'putaway', label: 'Putaway' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'picking', label: 'Picking' },
  { id: 'packing', label: 'Packing' },
  { id: 'dispatch', label: 'Dispatch' }
];

export const DemoProgressIndicator: React.FC = () => {
  const { isActive, currentStep, endDemo } = useDemo();

  if (!isActive) return null;

  const getStepStatus = (stepId: string) => {
    const currentIndex = STEPS.findIndex(s => s.id === currentStep);
    const stepIndex = STEPS.findIndex(s => s.id === stepId);

    if (currentStep === 'complete' || stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="fixed bottom-6 right-6 z-40 w-64 bg-white dark:bg-[#0F172A] rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
      >
        <div className="flex items-center justify-between p-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Demo Scenario
          </span>
          <button
            onClick={endDemo}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            title="End Demo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 flex flex-col gap-3">
          {STEPS.map((step) => {
            const status = getStepStatus(step.id);
            return (
              <div key={step.id} className="flex items-center gap-3">
                {status === 'completed' && <Check className="w-4 h-4 text-green-500" />}
                {status === 'current' && <CircleDot className="w-4 h-4 text-blue-500" />}
                {status === 'upcoming' && <Circle className="w-4 h-4 text-slate-300 dark:text-slate-700" />}
                
                <span className={`text-sm font-medium ${
                  status === 'completed' ? 'text-slate-600 dark:text-slate-400' :
                  status === 'current' ? 'text-blue-600 dark:text-blue-400 font-semibold' :
                  'text-slate-400 dark:text-slate-600'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
