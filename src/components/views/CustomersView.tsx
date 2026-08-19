import React, { useState } from 'react';
import { Customer, SalesOrder } from '../../types';
import { Search, Users, ExternalLink, Package, Plus, X } from 'lucide-react';

export const CustomersView: React.FC<{ customers: Customer[], salesOrders: SalesOrder[], onAddCustomer?: (c: Customer) => void, onShowToast?: (msg: string, type: 'success'|'error') => void }> = ({ customers, salesOrders, onAddCustomer, onShowToast }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState<Partial<Customer>>({ name: '', code: '', email: '', phone: '', address: '' });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer.name || !newCustomer.code) return;
    
    if (onAddCustomer) {
      onAddCustomer({
        id: `CUST-${Math.random().toString(36).substr(2, 9)}`,
        name: newCustomer.name,
        code: newCustomer.code,
        email: newCustomer.email || '',
        phone: newCustomer.phone || '',
        address: newCustomer.address || '',
        status: 'Active'
      });
    }
    setIsAddModalOpen(false);
    setNewCustomer({ name: '', code: '', email: '', phone: '', address: '' });
    onShowToast?.(`Customer ${newCustomer.name} added successfully`, 'success');
  };

  const [search, setSearch] = useState('');

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Users className="w-6 h-6 text-blue-600" />
          Customers
        </h1>
      </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input type="text" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-96 pl-9 pr-4 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm dark:text-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(cust => {
          const custSOs = salesOrders.filter(so => so.customerId === cust.id);
          const totalVal = custSOs.reduce((acc, so) => acc + so.totalAmount, 0);
          
          return (
            <div key={cust.id} className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{cust.name}</h3>
                  <div className="text-xs text-slate-500">{cust.code}</div>
                </div>
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">{cust.status}</span>
              </div>
              <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Contact:</span>
                  <span className="text-slate-900 dark:text-slate-300">{cust.contactPerson}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Orders:</span>
                  <span className="text-slate-900 dark:text-slate-300">{custSOs.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Revenue:</span>
                  <span className="text-slate-900 dark:text-slate-300">${totalVal.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-sm transition-colors">
                  <Package className="w-4 h-4" /> View Orders
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-lg border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Add New Customer</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Customer Name</label>
                  <input required type="text" value={newCustomer.name} onChange={e => setNewCustomer({...newCustomer, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Code</label>
                  <input required type="text" value={newCustomer.code} onChange={e => setNewCustomer({...newCustomer, code: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input type="email" value={newCustomer.email} onChange={e => setNewCustomer({...newCustomer, email: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                  <input type="text" value={newCustomer.phone} onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Save Customer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
