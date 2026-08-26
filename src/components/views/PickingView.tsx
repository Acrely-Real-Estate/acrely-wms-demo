import React, { useState } from 'react';
import { SalesOrder } from '../../types';
import { Scan, Search, MapPin, CheckCircle2, ScanLine, Filter, AlertCircle, ShoppingCart } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

interface PickingViewProps {
  onShowToast?: (msg: string, type?: 'success'|'error') => void;
  salesOrders?: SalesOrder[];
  onUpdateOrder?: (order: SalesOrder) => void;
}

export const PickingView: React.FC<PickingViewProps> = ({ salesOrders = [], onUpdateOrder, onShowToast }) => {
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [scannedItem, setScannedItem] = useState('');
  const [scannedLocation, setScannedLocation] = useState('');
  
  // Local state to track picking progress for the active order
  const [pickedItems, setPickedItems] = useState<Record<string, number>>({});

  const pickingOrders = salesOrders.filter(o => o.status === 'Picking');
  const activeOrder = pickingOrders.find(o => o.id === activeOrderId) || null;

  const startPicking = (orderId: string) => {
    setActiveOrderId(orderId);
    setPickedItems({});
    setScannedItem('');
    setScannedLocation('');
  };

  const { isActive, currentStep, nextStep: demoNextStep } = useDemo();

  const handleConfirmPick = (productId: string, expectedQty: number) => {
    const currentPicked = pickedItems[productId] || 0;
    if (currentPicked < expectedQty) {
      const newPicked = { ...pickedItems, [productId]: expectedQty };
      setPickedItems(newPicked);
      
      // Auto-clear inputs for next scan
      setScannedItem('');
      
      // Check if order is fully picked
      if (activeOrder) {
        const isFullyPicked = activeOrder.items.every(item => {
          const pickedQty = item.productId === productId ? (newPicked[productId] || 0) : (newPicked[item.productId] || 0);
          return pickedQty >= item.quantity;
        });
        
        if (isFullyPicked) {
          if (onUpdateOrder) {
            onUpdateOrder({ ...activeOrder, status: 'Packed' });
          }
          onShowToast?.(`Order ${activeOrder.orderNumber || activeOrder.id} fully picked and sent to Packing`, 'success');
          
          if (isActive && (activeOrder.orderNumber === 'SO-20491' || activeOrder.id === 'SO-20491')) {
            demoNextStep();
          }

          setActiveOrderId(null);
        } else {
          onShowToast?.('Item picked', 'success');
        }
      }
    }
  };

  const handleShortPick = () => {
    onShowToast?.('Item marked as short pick. Inventory discrepancy logged.', 'error');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Scan className="w-6 h-6 text-indigo-600" />
            Order Picking
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Execute picking tasks and manage tote fulfillment
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col h-[600px]">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F172A]/50">
              <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-slate-500" />
                Orders Ready for Picking ({pickingOrders.length})
              </h2>
            </div>
            
            <div className="p-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1E293B]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Scan Tote or Order ID..." 
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {pickingOrders.length > 0 ? pickingOrders.map(order => (
                <div 
                  key={order.id} 
                  onClick={() => startPicking(order.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    activeOrderId === order.id 
                      ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] hover:border-indigo-300 dark:hover:border-indigo-700'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-slate-900 dark:text-white">{order.orderNumber}</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {order.items.length} items
                    </span>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Customer: {order.customerName}
                  </div>
                </div>
              )) : (
                <div className="text-center p-8 text-slate-500">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3 opacity-50" />
                  <p>All picking caught up.</p>
                  <p className="text-xs mt-1">Release more orders from the Orders page.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Active Task Execution */}
        <div className="lg:col-span-2">
          {!activeOrder ? (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-[600px] flex flex-col items-center justify-center text-center p-8">
              <Scan className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ready to Pick</h3>
              <p className="text-slate-500 max-w-sm">
                Select an order from the list or scan a tote barcode to begin picking operations.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-[600px] flex flex-col">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-indigo-50 dark:bg-indigo-900/10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-indigo-900 dark:text-indigo-400">{activeOrder.orderNumber}</h2>
                    <p className="text-indigo-700/70 dark:text-indigo-400/70 mt-1">Order Picking Active</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                      {Object.values(pickedItems).reduce((a: number, b: number) => a + b, 0)} / {activeOrder.items.reduce((acc, item) => acc + item.quantity, 0)}
                    </div>
                    <p className="text-xs font-medium text-indigo-700/70 dark:text-indigo-400/70 uppercase tracking-wider">Units Picked</p>
                  </div>
                </div>

                {/* Scanner Interface */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Scan Location..." 
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-mono text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-0 transition-colors"
                      value={scannedLocation}
                      onChange={(e) => setScannedLocation(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <ScanLine className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Scan Product..." 
                      className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-mono text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-0 transition-colors"
                      value={scannedItem}
                      onChange={(e) => setScannedItem(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 border-b border-slate-200 dark:border-slate-700 pb-2">Pick List</h3>
                {activeOrder.items.map((item, index) => {
                  const pickedQty = pickedItems[item.productId] || 0;
                  const isFullyPicked = pickedQty >= item.quantity;
                  
                  return (
                    <div 
                      key={item.productId}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        isFullyPicked 
                          ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-900/10 opacity-70' 
                          : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-[#1E293B] shadow-sm'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${
                            isFullyPicked ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-300' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className={`font-bold text-lg ${isFullyPicked ? 'text-emerald-900 dark:text-emerald-400 line-through' : 'text-slate-900 dark:text-white'}`}>
                                {item.productId}
                              </h4>
                              {isFullyPicked && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-sm">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              <span className="font-mono font-medium text-slate-600 dark:text-slate-400">
                                {`A${(index % 3) + 1}-B${(index % 5) + 1}-S${(index % 2) + 1}`}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-right mr-4">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Quantity</div>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">
                              <span className={isFullyPicked ? 'text-emerald-500' : 'text-indigo-600 dark:text-indigo-400'}>{pickedQty}</span>
                              <span className="text-slate-300 dark:text-slate-600 mx-1">/</span>
                              {item.quantity}
                            </div>
                          </div>
                          {!isFullyPicked && (
                            <button 
                              onClick={() => handleConfirmPick(item.productId, item.quantity)}
                              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-sm transition-colors"
                            >
                              Pick
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A]/50 flex justify-between">
                <button 
                  onClick={handleShortPick}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4" /> Report Exception
                </button>
                
                <button 
                  onClick={() => setActiveOrderId(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
                >
                  Suspend Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
