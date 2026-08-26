import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { PackageCheck, CheckCircle2, Workflow, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OrderFulfilledModal: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const { currentStep, isActive, endDemo } = useDemo();

  if (!isActive || currentStep !== 'complete') return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative w-full max-w-md bg-white dark:bg-[#0F172A] rounded-2xl shadow-2xl overflow-hidden border border-emerald-200 dark:border-emerald-900/50"
        >
          <div className="bg-emerald-50 dark:bg-emerald-900/20 p-8 text-center border-b border-emerald-100 dark:border-emerald-900/30">
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 ring-8 ring-white dark:ring-[#0F172A]">
              <PackageCheck className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400 mb-1 tracking-tight">
              ORDER FULFILLED
            </h2>
            <p className="text-emerald-700/80 dark:text-emerald-400/80 font-mono text-sm tracking-wider">
              SO-20491
            </p>
          </div>

          <div className="p-8">
            <div className="space-y-4 mb-8">
              {[
                'Received',
                'Putaway',
                'Picked',
                'Packed',
                'Dispatched'
              ].map((step, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={step} 
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"
                >
                  <span className="font-medium text-slate-700 dark:text-slate-300">{step}</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </motion.div>
              ))}
            </div>
            
            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">
              Acrely WMS connected the entire workflow seamlessly.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  endDemo();
                  onExplore();
                }}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 text-white rounded-xl font-bold transition-colors"
              >
                Explore the Platform
              </button>
              <button
                onClick={() => {
                  endDemo();
                  onExplore(); // Or a real booking link
                }}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 rounded-xl font-bold transition-colors"
              >
                Book a Demo <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
