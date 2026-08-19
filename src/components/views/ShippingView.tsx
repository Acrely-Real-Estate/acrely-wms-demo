import React, { useState } from 'react';
import { SalesOrder } from '../../types';
import { Truck, Search, CheckCircle2, PackageCheck, ScanLine, Printer, Download, MapPin } from 'lucide-react';

interface ShippingViewProps {
  onShowToast?: (msg: string, type?: 'success'|'error') => void;
  salesOrders?: SalesOrder[];
  onUpdateOrder?: (order: SalesOrder) => void;
}

export const ShippingView: React.FC<ShippingViewProps> = ({ salesOrders = [], onUpdateOrder, onShowToast }) => {
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  const shippedOrders = salesOrders.filter(o => o.status === 'Shipped');
  const deliveredOrders = salesOrders.filter(o => o.status === 'Delivered');
  
  const activeOrder = shippedOrders.find(o => o.id === activeOrderId) || null;

  const handlePrint = (docType: string) => {
    onShowToast?.(`${docType} generated and sent to printer`, 'success');
  };

  const handleDispatch = () => {
    if (activeOrder && onUpdateOrder) {
      onShowToast?.(`Shipment for ${activeOrder.orderNumber} marked as delivered/dispatched`, 'success');
      onUpdateOrder({ ...activeOrder, status: 'Delivered' });
      setActiveOrderId(null);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Truck className="w-6 h-6 text-indigo-600" />
            Outbound Shipping
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage staged shipments, print manifests, and confirm carrier pickups.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col h-[600px]">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F172A]/50">
              <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-slate-500" />
                Staged for Pickup ({shippedOrders.length})
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {shippedOrders.length > 0 ? shippedOrders.map(order => (
                <div 
                  key={order.id} 
                  onClick={() => setActiveOrderId(order.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    activeOrderId === order.id 
                      ? 'border-indigo-500 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] hover:border-indigo-300 dark:hover:border-indigo-700'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-slate-900 dark:text-white">{order.orderNumber}</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                      Staged
                    </span>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 flex justify-between">
                    <span>{order.customerName}</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">Carrier Pick-up</span>
                  </div>
                </div>
              )) : (
                <div className="text-center p-8 text-slate-500">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3 opacity-50" />
                  <p>No staged shipments pending.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {!activeOrder ? (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-[600px] flex flex-col items-center justify-center text-center p-8">
              <Truck className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Dispatch Station</h3>
              <p className="text-slate-500 max-w-sm">
                Select a staged shipment from the queue to process carrier pickup and generate final manifests.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm h-[600px] flex flex-col">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-indigo-50 dark:bg-indigo-900/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-indigo-900 dark:text-indigo-400">{activeOrder.orderNumber}</h2>
                    <p className="text-indigo-700/70 dark:text-indigo-400/70 mt-1">Ready for Dispatch</p>
                  </div>
                  <div className="text-right">
                    <div className="px-3 py-1 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 rounded-lg text-sm font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" /> Staged at Dock 4
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider">Destination</h3>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                      <p className="font-bold text-slate-900 dark:text-white">{activeOrder.customerName}</p>
                      <p className="text-slate-600 dark:text-slate-300 mt-1 text-sm">123 Logistics Way<br/>Suite 400<br/>Atlanta, GA 30301</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider">Carrier Details</h3>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                      <p className="font-bold text-slate-900 dark:text-white">FedEx Ground</p>
                      <p className="text-slate-600 dark:text-slate-300 mt-1 text-sm font-mono tracking-wider">TRK: 98129940192348</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider">Shipment Documents</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Printer className="w-5 h-5 text-slate-400" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">Bill of Lading (BOL)</span>
                      </div>
                      <button onClick={() => handlePrint('BOL')} className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 text-sm font-medium">Print</button>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Download className="w-5 h-5 text-slate-400" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">Commercial Invoice</span>
                      </div>
                      <button onClick={() => handlePrint('Invoice')} className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 text-sm font-medium">Download PDF</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A]/50 flex justify-end gap-3">
                <button 
                  onClick={() => setActiveOrderId(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={handleDispatch}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors flex items-center gap-2"
                >
                  Confirm Carrier Pickup <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
