import React, { useState } from 'react';
import { ArrowUpToLine, Search, Filter, Box, MapPin, CheckCircle2, ScanLine } from 'lucide-react';

import { useDemo } from '../../context/DemoContext';

interface PutawayTask {
  id: string;
  lpn: string;
  item: string;
  qty: number;
  suggestedLocation: string;
  status: 'pending' | 'in_progress' | 'completed';
}

interface PutawayViewProps { onShowToast?: (msg: string, type?: 'success'|'error') => void; }

export const PutawayView: React.FC<PutawayViewProps> = ({ onShowToast }) => {
  const { currentStep, nextStep: demoNextStep, isActive } = useDemo();
  
  const [tasks, setTasks] = useState<PutawayTask[]>([
    ...(isActive ? [{ id: 'PT-DEMO', lpn: 'LPN-10482', item: 'AC-2048', qty: 240, suggestedLocation: 'A01-B03-S02', status: 'pending' as const }] : []),
    { id: 'PT-1001', lpn: 'LPN-998822', item: 'Widget A', qty: 100, suggestedLocation: 'A1-B2-S1', status: 'pending' },
    { id: 'PT-1002', lpn: 'LPN-998823', item: 'Widget B', qty: 50, suggestedLocation: 'A1-B2-S2', status: 'pending' },
    { id: 'PT-1003', lpn: 'LPN-998824', item: 'Widget C', qty: 200, suggestedLocation: 'B3-A1-S1', status: 'in_progress' },
  ]);

  const [activeTask, setActiveTask] = useState<PutawayTask | null>(null);
  const [scannedLocation, setScannedLocation] = useState('');

  if (activeTask) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => setActiveTask(null)}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            ← Back to Queue
          </button>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Execute Putaway</h1>
        </div>

        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto overflow-hidden">
          <div className="p-6 bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Target LPN</p>
                <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white">{activeTask.lpn}</div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Item / Qty</p>
                <div className="text-lg font-bold text-slate-900 dark:text-white">{activeTask.item} <span className="text-slate-500 font-normal">x{activeTask.qty}</span></div>
              </div>
            </div>
          </div>

          <div className="p-8 text-center space-y-8">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">System Directed Location</p>
              <div className="inline-flex items-center gap-3 px-6 py-4 bg-emerald-50 dark:bg-emerald-900/20 border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl">
                <MapPin className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                <span className="text-4xl font-mono font-bold text-emerald-700 dark:text-emerald-400">{activeTask.suggestedLocation}</span>
              </div>
            </div>

            <div className="max-w-xs mx-auto">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 text-left">
                Scan Destination Bin to Confirm
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <ScanLine className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  autoFocus
                  value={scannedLocation}
                  onChange={(e) => setScannedLocation(e.target.value)}
                  placeholder="Scan bin barcode..."
                  className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-mono"
                />
              </div>
            </div>

            <button 
              disabled={!scannedLocation}
              onClick={() => {
                if (scannedLocation !== activeTask.suggestedLocation) {
                  onShowToast?.('Warning: Scanned location does not match suggested bin', 'error');
                  return;
                }
                setTasks(tasks.filter(t => t.id !== activeTask.id));
                setActiveTask(null);
                setScannedLocation('');
                onShowToast?.(`Putaway completed. Location updated.`, 'success');
                if (activeTask.id === 'PT-DEMO') {
                  demoNextStep();
                }
              }}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-lg font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <CheckCircle2 className="w-6 h-6" />
              Confirm Putaway
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <ArrowUpToLine className="w-6 h-6 text-indigo-600" />
            Putaway Tasks
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Move received LPNs to their designated storage bins.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Scan LPN..." 
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button className="p-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map(task => (
          <div 
            key={task.id} 
            onClick={() => setActiveTask(task)}
            className="bg-white dark:bg-[#1E293B] rounded-lg border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs font-bold font-mono">
                {task.lpn}
              </div>
              {task.status === 'in_progress' && (
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
              )}
            </div>
            
            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{task.item}</h3>
            <p className="text-sm text-slate-500 mb-4">Quantity: {task.qty}</p>
            
            <div className="flex items-center gap-2 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-700 dark:text-indigo-400 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 transition-colors">
              <MapPin className="w-5 h-5" />
              <span className="font-mono font-bold">{task.suggestedLocation}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
