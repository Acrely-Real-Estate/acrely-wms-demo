import React from 'react';
import { DEMO_MODE } from '../../config';
import { DemoBadge } from '../demo/DemoBadge';
import { Warehouse, Product, SalesOrder, PurchaseOrder } from '../../types';
import { 
  Package, ArrowDownToLine, ArrowUpFromLine, AlertTriangle, TrendingUp, 
  Activity, Box, Truck, CheckSquare, BarChart3, Clock, AlertCircle
} from 'lucide-react';

interface DashboardViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  onNavigate?: (tab: string) => void;
  warehouses: Warehouse[];
  products: Product[];
  salesOrders: SalesOrder[];
  purchaseOrders: PurchaseOrder[];
}

import { TryAcrelyCommandCenter } from '../demo/TryAcrelyCommandCenter';

export const DashboardView: React.FC<DashboardViewProps> = ({ 
  warehouses, products, salesOrders, purchaseOrders, onNavigate 
}) => {

  const totalInventoryUnits = products.reduce((acc, p) => acc + p.currentStock, 0);
  const totalInventoryValue = products.reduce((acc, p) => acc + (p.currentStock * p.costPrice), 0);
  
  const pendingOrders = salesOrders.filter(o => o.status === 'Pending Allocation' || o.status === 'Picking' || o.status === 'Packed');
  const receivingOrders = purchaseOrders.filter(o => o.status === 'Receiving');
  const shippedToday = salesOrders.filter(o => o.status === 'Shipped' || o.status === 'Delivered').length;
  
  const lowStockProducts = products.filter(p => p.availableStock <= p.reorderLevel);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            Operations Dashboard
            {DEMO_MODE && <DemoBadge label="LIVE DEMO" />}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time overview of warehouse performance and exceptions.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onNavigate?.('receiving')} className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <ArrowDownToLine className="w-4 h-4" />
            Receiving
          </button>
          <button onClick={() => onNavigate?.('orders')} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
            <Package className="w-4 h-4" />
            Fulfillment
          </button>
        </div>
      </div>

      <TryAcrelyCommandCenter onNavigate={(tab) => onNavigate?.(tab)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Units</div>
            <Box className="w-5 h-5 text-blue-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{totalInventoryUnits.toLocaleString()}</div>
          <div className="mt-1 flex items-center text-xs text-green-600 dark:text-green-400">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+2.4% vs last week</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Inventory Value</div>
            <BarChart3 className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">${totalInventoryValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
          <div className="mt-1 flex items-center text-xs text-slate-500 dark:text-slate-400">
            <span>Current on-hand valuation</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Pending Orders</div>
            <Package className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{pendingOrders.length}</div>
          <div className="mt-1 flex items-center text-xs text-amber-600 dark:text-amber-400">
            <Clock className="w-3 h-3 mr-1" />
            <span>Requires fulfillment</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Shipped Today</div>
            <Truck className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{shippedToday}</div>
          <div className="mt-1 flex items-center text-xs text-green-600 dark:text-green-400">
            <Activity className="w-3 h-3 mr-1" />
            <span>On track for daily target</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Attention Required */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-red-200 dark:border-red-900/50 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              <h3 className="font-semibold text-red-900 dark:text-red-400">Attention Required</h3>
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              <div className="space-y-4">
                
                {lowStockProducts.slice(0, 3).map((p, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="mt-0.5 bg-orange-100 dark:bg-orange-900/30 p-1.5 rounded-md text-orange-600 dark:text-orange-400 shrink-0">
                      <ArrowDownToLine className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">Low Stock</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {p.sku} is below reorder level. Available: {p.availableStock}
                      </div>
                    </div>
                  </div>
                ))}

                {pendingOrders.length > 0 && (
                  <div className="flex gap-3">
                    <div className="mt-0.5 bg-red-100 dark:bg-red-900/30 p-1.5 rounded-md text-red-600 dark:text-red-400 shrink-0">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">Order at Risk</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {pendingOrders[0].soNumber} dispatch cutoff approaching.
                      </div>
                    </div>
                  </div>
                )}
                
                {receivingOrders.length > 0 && (
                  <div className="flex gap-3">
                    <div className="mt-0.5 bg-amber-100 dark:bg-amber-900/30 p-1.5 rounded-md text-amber-600 dark:text-amber-400 shrink-0">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">Receiving Delay</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {receivingOrders[0].poNumber} expected 2 hours ago.
                      </div>
                    </div>
                  </div>
                )}
                
              </div>
            </div>
            <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
               <button className="w-full text-center text-sm text-red-600 dark:text-red-400 font-medium hover:underline">
                 View All Exceptions
               </button>
            </div>
          </div>
        </div>
        
        {/* Right Column: Operations Overview */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden h-full">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Today's Operations</h3>
            </div>
            <div className="p-6">
               <div className="space-y-6">
                 
                 {/* Receiving Progress */}
                 <div>
                   <div className="flex justify-between items-end mb-2">
                     <div>
                       <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2">
                         <ArrowDownToLine className="w-4 h-4 text-blue-500" />
                         Receiving
                       </div>
                       <div className="text-xs text-slate-500 dark:text-slate-400">{purchaseOrders.filter(o => o.status === 'Received').length} / {purchaseOrders.length} POs Completed</div>
                     </div>
                     <div className="text-sm font-bold text-blue-600 dark:text-blue-400">{Math.round((purchaseOrders.filter(o => o.status === 'Received').length / purchaseOrders.length) * 100) || 0}%</div>
                   </div>
                   <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                     <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{width: `${Math.round((purchaseOrders.filter(o => o.status === 'Received').length / purchaseOrders.length) * 100) || 0}%`}}></div>
                   </div>
                 </div>

                 {/* Picking Progress */}
                 <div>
                   <div className="flex justify-between items-end mb-2">
                     <div>
                       <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2">
                         <CheckSquare className="w-4 h-4 text-amber-500" />
                         Picking
                       </div>
                       <div className="text-xs text-slate-500 dark:text-slate-400">{salesOrders.filter(o => ['Packed', 'Shipped', 'Delivered'].includes(o.status)).length} / {salesOrders.length} Orders Picked</div>
                     </div>
                     <div className="text-sm font-bold text-amber-600 dark:text-amber-400">{Math.round((salesOrders.filter(o => ['Packed', 'Shipped', 'Delivered'].includes(o.status)).length / salesOrders.length) * 100) || 0}%</div>
                   </div>
                   <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                     <div className="bg-amber-500 h-2 rounded-full transition-all duration-500" style={{width: `${Math.round((salesOrders.filter(o => ['Packed', 'Shipped', 'Delivered'].includes(o.status)).length / salesOrders.length) * 100) || 0}%`}}></div>
                   </div>
                 </div>

                 {/* Packing Progress */}
                 <div>
                   <div className="flex justify-between items-end mb-2">
                     <div>
                       <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2">
                         <Box className="w-4 h-4 text-emerald-500" />
                         Packing
                       </div>
                       <div className="text-xs text-slate-500 dark:text-slate-400">{salesOrders.filter(o => ['Shipped', 'Delivered'].includes(o.status)).length} / {salesOrders.length} Orders Packed</div>
                     </div>
                     <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{Math.round((salesOrders.filter(o => ['Shipped', 'Delivered'].includes(o.status)).length / salesOrders.length) * 100) || 0}%</div>
                   </div>
                   <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                     <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500" style={{width: `${Math.round((salesOrders.filter(o => ['Shipped', 'Delivered'].includes(o.status)).length / salesOrders.length) * 100) || 0}%`}}></div>
                   </div>
                 </div>

               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
