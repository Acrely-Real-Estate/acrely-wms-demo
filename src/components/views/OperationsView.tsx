import React from 'react';
import { ArrowDownToLine, ArrowUpFromLine, Barcode, CheckSquare, PackageCheck, Printer, RotateCcw, Scan, Truck, Plus } from 'lucide-react';
import { WmsModule } from '../../types';

interface OperationsViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  onNavigate: (module: WmsModule) => void;
}

export const OperationsView: React.FC<OperationsViewProps> = ({ onNavigate , onShowToast}) => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Operations Center</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Command center for all active warehouse floor operations.
        </p>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
          Task Queues
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          
          <div onClick={() => onNavigate('receiving')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-emerald-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors mb-4">
              <ArrowDownToLine className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Receiving Queue</h4>
            <p className="text-xs text-slate-500 mt-1">4 pending POs</p>
          </div>

          <div onClick={() => onNavigate('putaway')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-emerald-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors mb-4">
              <ArrowDownToLine className="w-5 h-5" style={{ transform: 'rotate(180deg)' }} />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Putaway Tasks</h4>
            <p className="text-xs text-slate-500 mt-1">3 LPNs to putaway</p>
          </div>

          <div onClick={() => onNavigate('picking')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-indigo-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors mb-4">
              <Scan className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Picking Queue</h4>
            <p className="text-xs text-slate-500 mt-1">12 orders to pick</p>
          </div>

          <div onClick={() => onNavigate('packing')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-indigo-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors mb-4">
              <PackageCheck className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Packing Queue</h4>
            <p className="text-xs text-slate-500 mt-1">8 orders to pack</p>
          </div>

          <div onClick={() => onNavigate('shipping')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-indigo-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors mb-4">
              <Truck className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Shipping Queue</h4>
            <p className="text-xs text-slate-500 mt-1">3 staged for dispatch</p>
          </div>

          <div onClick={() => onNavigate('returns')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-blue-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors mb-4">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Returns Queue</h4>
            <p className="text-xs text-slate-500 mt-1">2 pending RMA</p>
          </div>

          <div onClick={() => onNavigate('transfers')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-blue-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors mb-4">
              <ArrowUpFromLine className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Transfer Queue</h4>
            <p className="text-xs text-slate-500 mt-1">0 pending</p>
          </div>

          <div onClick={() => onNavigate('cycleCount')} className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg p-5 hover:border-amber-500 transition-colors cursor-pointer group shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors mb-4">
              <CheckSquare className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Cycle Count</h4>
            <p className="text-xs text-slate-500 mt-1">Zone B in progress</p>
          </div>

        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          
          <button onClick={() => onNavigate('receiving')} className="flex flex-col items-center justify-center p-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <ArrowDownToLine className="w-6 h-6 text-slate-700 dark:text-slate-300 mb-2" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">Receive<br/>Goods</span>
          </button>
          
          <button onClick={() => onNavigate('transfers')} className="flex flex-col items-center justify-center p-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <ArrowUpFromLine className="w-6 h-6 text-slate-700 dark:text-slate-300 mb-2" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">Create<br/>Transfer</span>
          </button>
          
          <button onClick={() => onNavigate('barcode')} className="flex flex-col items-center justify-center p-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <Printer className="w-6 h-6 text-slate-700 dark:text-slate-300 mb-2" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">Print<br/>Labels</span>
          </button>
          
          <button onClick={() => onNavigate('barcode')} className="flex flex-col items-center justify-center p-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <Barcode className="w-6 h-6 text-slate-700 dark:text-slate-300 mb-2" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">Scan<br/>Barcode</span>
          </button>
          
          <button onClick={() => onNavigate('products')} className="flex flex-col items-center justify-center p-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <Plus className="w-6 h-6 text-slate-700 dark:text-slate-300 mb-2" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">Create<br/>Product</span>
          </button>
          
          <button onClick={() => onNavigate('cycleCount')} className="flex flex-col items-center justify-center p-4 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <CheckSquare className="w-6 h-6 text-slate-700 dark:text-slate-300 mb-2" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">Start<br/>Cycle Count</span>
          </button>

        </div>
      </section>
    </div>
  );
};
