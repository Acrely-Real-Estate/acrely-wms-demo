import React, { useState } from 'react';
import { DEMO_MODE } from '../../config';
import { DemoBadge } from '../demo/DemoBadge';
import { Product, InventoryItem, LocationBin, Warehouse } from '../../types';
import { Box, Search, Filter, AlertTriangle, ArrowRightLeft } from 'lucide-react';

interface InventoryViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  products: Product[];
  inventoryItems: InventoryItem[];
  locations: LocationBin[];
  warehouses: Warehouse[];
}

export const InventoryView: React.FC<InventoryViewProps> = ({ 
  products, inventoryItems, locations, warehouses, onShowToast 
}) => {
  const [search, setSearch] = useState('');
  const [warehouseFilter, setWarehouseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredItems = inventoryItems.filter(item => {
    const product = products.find(p => p.id === item.productId);
    const loc = locations.find(l => l.id === item.locationBinId);
    
    if (!product || !loc) return false;

    const matchesSearch = 
      product.name.toLowerCase().includes(search.toLowerCase()) || 
      product.sku.toLowerCase().includes(search.toLowerCase()) ||
      loc.code.toLowerCase().includes(search.toLowerCase());
      
    const matchesWarehouse = warehouseFilter === 'All' || item.warehouseId === warehouseFilter;
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesWarehouse && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Box className="w-6 h-6 text-blue-600" />
            Inventory Control
            {DEMO_MODE && <DemoBadge label="DEMO SYSTEM" />}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time inventory levels, locations, and batch tracking.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by SKU, Product, or Bin Location..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 dark:text-white"
          />
        </div>
        <select 
          value={warehouseFilter}
          onChange={(e) => setWarehouseFilter(e.target.value)}
          className="bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-sm px-4 py-2 dark:text-white"
        >
          <option value="All">All Warehouses</option>
          {warehouses.map(w => (
            <option key={w.id} value={w.id}>{w.code}</option>
          ))}
        </select>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-sm px-4 py-2 dark:text-white"
        >
          <option value="All">All Statuses</option>
          <option value="Available">Available</option>
          <option value="Reserved">Reserved</option>
          <option value="Damaged">Damaged</option>
          <option value="Quarantine">Quarantine</option>
        </select>
      </div>

      <div className="overflow-x-auto bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800 uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">SKU / Product</th>
              <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Location</th>
              <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Quantity</th>
              <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
              <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Batch / Expiry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredItems.slice(0, 50).map(item => {
              const product = products.find(p => p.id === item.productId);
              const loc = locations.find(l => l.id === item.locationBinId);
              const wh = warehouses.find(w => w.id === item.warehouseId);
              
              return (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 dark:text-white">{product?.sku}</div>
                    <div className="text-xs text-slate-500">{product?.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 dark:text-white">{loc?.code}</div>
                    <div className="text-xs text-slate-500">{wh?.code} • {loc?.zoneId}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="font-medium text-slate-900 dark:text-white">
                      {item.quantity.toLocaleString()} {product?.unit}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Available' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      item.status === 'Reserved' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900 dark:text-white">{item.batchNumber || '-'}</div>
                    <div className="text-xs text-slate-500">{item.expiryDate || '-'}</div>
                  </td>
                </tr>
              );
            })}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                  No inventory records found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
