import React, { useState } from 'react';
import { Product, Warehouse } from '../../types';
import { ArrowLeftRight, Search, Plus, Filter, ArrowRight, Eye, CheckCircle2, Clock, Truck, X, XCircle, FileText, MapPin } from 'lucide-react';

interface Transfer {
  id: string;
  fromId: string;
  toId: string;
  items: number;
  units: number;
  requestedBy: string;
  priority: 'High' | 'Normal' | 'Low';
  status: 'Pending' | 'In Transit' | 'Completed' | 'Cancelled';
  date: string;
}

interface TransfersViewProps { 
  onShowToast?: (msg: string, type?: 'success'|'error') => void;
  warehouses: Warehouse[];
  products: Product[];
}

export const TransfersView: React.FC<TransfersViewProps> = ({ onShowToast, warehouses, products }) => {
  const [transfers, setTransfers] = useState<Transfer[]>([
    { id: 'TR-2026-001', fromId: warehouses[0]?.id || 'W1', toId: warehouses[1]?.id || 'W2', items: 12, units: 240, requestedBy: 'James Carter', priority: 'High', status: 'In Transit', date: 'Aug 17, 2026' },
    { id: 'TR-2026-002', fromId: warehouses[1]?.id || 'W2', toId: warehouses[0]?.id || 'W1', items: 5, units: 85, requestedBy: 'Emily Wilson', priority: 'Normal', status: 'Pending', date: 'Aug 17, 2026' },
  ]);
  
  const [activeTransfer, setActiveTransfer] = useState<Transfer | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [createForm, setCreateForm] = useState({
    from: warehouses[0]?.id || '',
    to: warehouses[1]?.id || '',
    product: '',
    quantity: '',
    priority: 'Normal',
    notes: ''
  });

  const getWarehouseName = (id: string) => warehouses.find(w => w.id === id)?.name || id;

  const filteredTransfers = transfers.filter(t => 
    t.id.toLowerCase().includes(search.toLowerCase()) || 
    getWarehouseName(t.fromId).toLowerCase().includes(search.toLowerCase()) ||
    getWarehouseName(t.toId).toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (createForm.from === createForm.to) {
      onShowToast?.('Source and destination cannot be the same', 'error');
      return;
    }
    const newTransfer: Transfer = {
      id: `TR-${new Date().getFullYear()}-${String(transfers.length + 1).padStart(3, '0')}`,
      fromId: createForm.from,
      toId: createForm.to,
      items: 1,
      units: parseInt(createForm.quantity) || 0,
      requestedBy: 'Current User',
      priority: createForm.priority as any,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    
    setTransfers([newTransfer, ...transfers]);
    setIsCreateModalOpen(false);
    onShowToast?.(`Transfer ${newTransfer.id} created successfully`, 'success');
  };

  const updateStatus = (id: string, status: Transfer['status']) => {
    setTransfers(transfers.map(t => t.id === id ? { ...t, status } : t));
    setActiveTransfer(null);
    onShowToast?.(`Transfer ${id} marked as ${status}`, 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <ArrowLeftRight className="w-6 h-6 text-indigo-600" />
            Stock Transfers
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage inter-warehouse and inter-location inventory movements.
          </p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          New Transfer
        </button>
      </div>

      {/* Main Content */}
      {!activeTransfer ? (
        <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-[#0F172A]/50">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search transfers..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-white dark:bg-[#1E293B] border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Transfer ID</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Source</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Destination</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredTransfers.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{t.id}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{getWarehouseName(t.fromId)}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{getWarehouseName(t.toId)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        t.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        t.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                        t.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setActiveTransfer(t)} className="text-indigo-600 hover:text-indigo-900 font-medium text-sm flex items-center justify-end gap-1 ml-auto">
                        <Eye className="w-4 h-4" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Transfer {activeTransfer.id}
              </h2>
              <div className="text-sm text-slate-500 mt-1">
                Requested by {activeTransfer.requestedBy} on {activeTransfer.date}
              </div>
            </div>
            <button onClick={() => setActiveTransfer(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
             <div>
               <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Origin</h3>
               <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                 <div className="font-medium text-slate-900 dark:text-white">{getWarehouseName(activeTransfer.fromId)}</div>
               </div>
             </div>
             <div>
               <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Destination</h3>
               <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                 <div className="font-medium text-slate-900 dark:text-white">{getWarehouseName(activeTransfer.toId)}</div>
               </div>
             </div>
          </div>
          
          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            {activeTransfer.status === 'Pending' && (
               <button onClick={() => updateStatus(activeTransfer.id, 'In Transit')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                 Dispatch Transfer
               </button>
            )}
            {activeTransfer.status === 'In Transit' && (
               <button onClick={() => updateStatus(activeTransfer.id, 'Completed')} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                 Receive Transfer
               </button>
            )}
          </div>
        </div>
      )}

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-indigo-500" />
                New Transfer Request
              </h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreateTransfer} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Source Warehouse</label>
                <select 
                  value={createForm.from}
                  onChange={(e) => setCreateForm({...createForm, from: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Destination Warehouse</label>
                <select 
                  value={createForm.to}
                  onChange={(e) => setCreateForm({...createForm, to: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Product</label>
                <select 
                  value={createForm.product}
                  onChange={(e) => setCreateForm({...createForm, product: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                  required
                >
                  <option value="">Select a product...</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity</label>
                <input 
                  type="number" 
                  min="1"
                  required
                  value={createForm.quantity}
                  onChange={(e) => setCreateForm({...createForm, quantity: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium">
                  Create Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
