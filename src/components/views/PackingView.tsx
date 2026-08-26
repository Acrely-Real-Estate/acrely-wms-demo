import React, { useState } from 'react';
import { SalesOrder } from '../../types';
import { Package, Search, Box, Printer, CheckCircle2, ChevronRight, CheckSquare, Weight, Truck } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

interface PackingViewProps {
  onShowToast?: (msg: string, type?: 'success'|'error') => void;
  salesOrders?: SalesOrder[];
  onUpdateOrder?: (order: SalesOrder) => void;
}

export const PackingView: React.FC<PackingViewProps> = ({ salesOrders = [], onUpdateOrder, onShowToast }) => {
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  
  const packingOrders = salesOrders.filter(o => o.status === 'Packed'); // Using 'Packed' as 'Ready for Packing' in this flow since Picking completes it to Packed. Wait, actually Picking completes it to 'Packed', so let's use 'Packed' as the starting state for Packing view, then transition to 'Shipped'. Actually, in WMS, picking -> Packed -> Shipped. If picking sets it to Packed, we should probably set it to 'Picked' in Picking, and 'Packed' in Packing.
  // Wait, let's just make Picking set it to "Picked" (or 'Pending Packing' but 'Picked' is standard) and Packing sets it to 'Packed' or 'Shipped'.
  // Since 'status' type allows: 'Draft' | 'Pending Allocation' | 'Picking' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled'
  // So Picking -> 'Packed' isn't quite right if Packing handles it. 
  // Let's filter on 'Packed' for Shipping, and 'Picked' for Packing? But 'Picked' isn't in the type.
  // Let's use 'Packed' for shipping, and modify the Picking to transition to 'Packed'? Wait, let's modify the Picking script to transition to 'Packed' and modify Packing to transition to 'Shipped'.
  const ordersToPack = salesOrders.filter(o => o.status === 'Picking'); // If we fix it later. For now, let's assume it was sent to 'Packed' by picking, so PackingView will actually handle shipping? No, let's just use 'Packed' for packing.
  
  // Wait! Let's filter for 'Packed'.
  const packedOrders = salesOrders.filter(o => o.status === 'Packed');
  
  const activeOrder = packedOrders.find(o => o.id === activeOrderId) || null;

  const { isActive, nextStep: demoNextStep } = useDemo();

  const startPacking = (orderId: string) => {
    setActiveOrderId(orderId);
  };

  const handleCompletePacking = () => {
    if (activeOrder && onUpdateOrder) {
      onUpdateOrder({ ...activeOrder, status: 'Shipped' });
      onShowToast?.(`Order ${activeOrder.orderNumber || activeOrder.id} packed and marked as Shipped`, 'success');
      
      if (isActive && (activeOrder.orderNumber === 'SO-20491' || activeOrder.id === 'SO-20491')) {
        demoNextStep();
      }

      setActiveOrderId(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-emerald-600" />
            Packing Station
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Pack items, generate shipping labels, and finalize orders for dispatch.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col h-[600px]">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F172A]/50">
              <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Box className="w-4 h-4 text-slate-500" />
                Orders to Pack ({packedOrders.length})
              </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {packedOrders.length > 0 ? packedOrders.map(order => (
                <div 
                  key={order.id} 
                  onClick={() => startPacking(order.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    activeOrderId === order.id 
                      ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] hover:border-emerald-300 dark:hover:border-emerald-700'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-slate-900 dark:text-white">{order.orderNumber}</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {order.items.reduce((acc, item) => acc + item.quantity, 0)} units
                    </span>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Customer: {order.customerName}
                  </div>
                </div>
              )) : (
                <div className="text-center p-8 text-slate-500">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3 opacity-50" />
                  <p>All orders are packed.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Active Task Execution */}
        <div className="lg:col-span-2">
          {!activeOrder ? (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-[600px] flex flex-col items-center justify-center text-center p-8">
              <Package className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ready to Pack</h3>
              <p className="text-slate-500 max-w-sm">
                Select an order from the queue to verify items and generate shipping labels.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-[600px] flex flex-col">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-emerald-50 dark:bg-emerald-900/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">{activeOrder.orderNumber}</h2>
                    <p className="text-emerald-700/70 dark:text-emerald-400/70 mt-1">Packing Station Active</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Items Verification</h3>
                  <div className="border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-700">
                    {activeOrder.items.map((item, index) => (
                      <div key={item.productId} className="p-4 flex justify-between items-center bg-slate-50 dark:bg-slate-800/30">
                        <div className="flex items-center gap-3">
                          <CheckSquare className="w-5 h-5 text-emerald-500" />
                          <span className="font-medium text-slate-900 dark:text-white">{item.productId}</span>
                        </div>
                        <span className="text-slate-600 dark:text-slate-300 font-bold">{item.quantity} units</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-white dark:bg-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-slate-900 dark:text-white">Box Selection</h4>
                      <Box className="w-4 h-4 text-slate-400" />
                    </div>
                    <select className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 text-sm dark:text-white">
                      <option>Medium Box (12x12x10)</option>
                      <option>Large Box (18x18x16)</option>
                      <option>Small Polymailer</option>
                    </select>
                  </div>
                  
                  <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-white dark:bg-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-slate-900 dark:text-white">Weight</h4>
                      <Weight className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="text" defaultValue="2.4" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded px-3 py-2 text-sm dark:text-white" />
                      <span className="text-slate-500 text-sm">lbs</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg bg-indigo-50/50 dark:bg-indigo-900/10">
                  <div className="flex items-center gap-3 text-indigo-700 dark:text-indigo-400">
                    <Printer className="w-5 h-5" />
                    <span className="font-medium">Shipping Label & Packing Slip</span>
                  </div>
                  <button onClick={() => onShowToast?.('Labels printed successfully', 'success')} className="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/40 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 rounded font-medium text-sm transition-colors">
                    Print Documents
                  </button>
                </div>
              </div>

              <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A]/50 flex justify-end gap-3">
                <button 
                  onClick={() => setActiveOrderId(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleCompletePacking}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-sm transition-colors flex items-center gap-2"
                >
                  Complete & Ship <Truck className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
