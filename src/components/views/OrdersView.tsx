import React, { useState } from 'react';
import { SalesOrder } from '../../types';
import { Search, Filter, ClipboardList, CheckSquare, Play, MapPin, Eye } from 'lucide-react';

interface OrdersViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  salesOrders: SalesOrder[];
  onUpdateOrder?: (order: SalesOrder) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ salesOrders, onUpdateOrder, onShowToast }) => {
  const [search, setSearch] = useState('');

  const handleRelease = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShowToast?.('Order released to warehouse for picking', 'success');
  };

  
  const filteredOrders = salesOrders.filter(o => 
    o.soNumber.toLowerCase().includes(search.toLowerCase()) || 
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-purple-600" />
            Sales Orders
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage customer orders and release them to the warehouse for fulfillment.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search orders..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button className="p-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm overflow-x-auto overflow-hidden">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-500">Order No</th>
              <th className="px-6 py-4 font-semibold text-slate-500">Customer</th>
              <th className="px-6 py-4 font-semibold text-slate-500">Date</th>
              <th className="px-6 py-4 font-semibold text-slate-500">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-500 text-right">Items</th>
              <th className="px-6 py-4 font-semibold text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredOrders.map(so => (
              <tr key={so.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4 font-mono font-medium text-slate-900 dark:text-white">{so.soNumber}</td>
                <td className="px-6 py-4 text-slate-900 dark:text-white font-medium">{so.customerName}</td>
                <td className="px-6 py-4 text-slate-500">{new Date(so.orderDate).toLocaleDateString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    so.status === 'Draft' ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400' :
                    so.status === 'Pending Allocation' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    so.status === 'Picking' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' :
                    so.status === 'Packed' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                  }`}>
                    {so.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-medium text-slate-900 dark:text-white">
                  {so.items.length}
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  {so.status === 'Draft' || so.status === 'Pending Allocation' ? (
                    <button className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-medium transition-colors">
                      Release to Warehouse
                    </button>
                  ) : (
                    <button disabled className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded text-xs font-medium cursor-not-allowed">
                      Released
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
