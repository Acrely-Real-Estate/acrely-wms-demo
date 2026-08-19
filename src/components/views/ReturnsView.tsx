import React, { useState } from 'react';
import { RotateCcw, Search, CheckCircle2, ShieldAlert, FileText, ScanLine, AlertTriangle, ArrowRight } from 'lucide-react';

interface ReturnsViewProps { onShowToast?: (msg: string, type?: 'success'|'error') => void; }

export const ReturnsView: React.FC<ReturnsViewProps> = ({ onShowToast }) => {
  const [activeReturn, setActiveReturn] = useState<string | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const [returns, setReturns] = useState([
    { id: 'RMA-10492', orderId: 'SO-9921', item: 'Widget Pro (PROD-1029)', qty: 2, reason: 'Defective', status: 'pending' },
    { id: 'RMA-10493', orderId: 'SO-9950', item: 'Widget Basic (PROD-1030)', qty: 1, reason: 'Wrong Item Shipped', status: 'pending' },
  ]);

  if (activeReturn) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => setActiveReturn(null)}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            ← Back to Returns
          </button>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Process Return</h1>
        </div>

        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto overflow-hidden">
          <div className="p-6 bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800 flex justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">RMA Number</p>
              <h2 className="text-2xl font-mono font-bold text-slate-900 dark:text-white">RMA-10492</h2>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Original Order</p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">SO-9921</h2>
            </div>
          </div>

          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Returned Items</h3>
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#0F172A] rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center">
                  <ScanLine className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Widget Pro (PROD-1029)</div>
                  <div className="text-sm text-slate-500">Qty: 2 • Reason: Defective</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Inspection & Disposition</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <button onClick={() => { setSelectedAction('stock'); onShowToast?.('Selected: Return to Stock'); }} className={`flex flex-col items-center justify-center p-6 border-2 transition-colors ${selectedAction === 'stock' ? 'border-emerald-500 bg-emerald-100' : 'border-emerald-200'} dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors`}>
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-3" />
                <span className="font-bold text-emerald-800 dark:text-emerald-300">Return to Stock</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-500 text-center mt-1">Item is sellable. Move to Putaway.</span>
              </button>
              
              <button onClick={() => { setSelectedAction('quarantine'); onShowToast?.('Selected: Quarantine'); }} className={`flex flex-col items-center justify-center p-6 border-2 transition-colors ${selectedAction === 'quarantine' ? 'border-amber-500 bg-amber-100' : 'border-amber-200'} dark:border-amber-800 bg-amber-50 dark:bg-amber-900/10 rounded-xl hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors`}>
                <ShieldAlert className="w-8 h-8 text-amber-600 dark:text-amber-400 mb-3" />
                <span className="font-bold text-amber-800 dark:text-amber-300">Quarantine</span>
                <span className="text-xs text-amber-600 dark:text-amber-500 text-center mt-1">Requires further testing or repair.</span>
              </button>

              <button onClick={() => { setSelectedAction('scrap'); onShowToast?.('Selected: Scrap / Dispose'); }} className={`flex flex-col items-center justify-center p-6 border-2 transition-colors ${selectedAction === 'scrap' ? 'border-red-500 bg-red-100' : 'border-red-200'} dark:border-red-800 bg-red-50 dark:bg-red-900/10 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors`}>
                <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400 mb-3" />
                <span className="font-bold text-red-800 dark:text-red-300">Scrap / Dispose</span>
                <span className="text-xs text-red-600 dark:text-red-500 text-center mt-1">Item is unsellable. Write off.</span>
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Inspection Notes
              </label>
              <textarea 
                rows={3} 
                className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white"
                placeholder="Add notes about the item's condition..."
              ></textarea>
            </div>
            
            <button className="w-full mt-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2">
              Confirm Disposition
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
            <RotateCcw className="w-6 h-6 text-indigo-600" />
            Returns (RMA) Processing
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Receive, inspect, and disposition customer returns.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Scan RMA or Order..."
              className="pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-[#1E293B] text-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm overflow-x-auto overflow-hidden">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-500">RMA Number</th>
              <th className="px-6 py-4 font-semibold text-slate-500">Original Order</th>
              <th className="px-6 py-4 font-semibold text-slate-500">Item</th>
              <th className="px-6 py-4 font-semibold text-slate-500">Reason</th>
              <th className="px-6 py-4 font-semibold text-slate-500 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {returns.map(r => (
              <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4 font-mono font-medium text-slate-900 dark:text-white">{r.id}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-mono">{r.orderId}</td>
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{r.item} <span className="text-slate-500 font-normal">x{r.qty}</span></td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                    {r.reason}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => setActiveReturn(r.id)}
                    className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 rounded text-sm font-medium transition-colors"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
