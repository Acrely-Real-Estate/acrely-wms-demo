import React, { useState } from 'react';
import { Product } from '../../types';
import {
  X, Package, Search, Plus, Filter, Edit2, Trash2, ArrowUpDown, ChevronDown, ChevronRight, Layers, DollarSign, Tag, Info, AlertCircle
} from 'lucide-react';

interface ProductsViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  products: Product[];
  onAddProduct?: (p: Product) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({ products, onAddProduct, onShowToast }) => {
  const [search, setSearch] = useState('');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({ name: '', sku: '', category: 'General', unitOfMeasure: 'each', costPrice: 0, sellingPrice: 0 });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.sku) return;
    
    if (onAddProduct) {
      onAddProduct({
        id: `PROD-${Math.random().toString(36).substr(2, 9)}`,
        name: newProduct.name,
        sku: newProduct.sku,
        description: newProduct.description || '',
        category: newProduct.category || 'General',
        barcode: newProduct.barcode || newProduct.sku,
        unitOfMeasure: newProduct.unitOfMeasure || 'each',
        costPrice: Number(newProduct.costPrice),
        sellingPrice: Number(newProduct.sellingPrice),
        weight: 0,
        dimensions: { length: 0, width: 0, height: 0 },
        suppliers: []
      });
    }
    setIsAddModalOpen(false);
    setNewProduct({ name: '', sku: '', category: 'General', unitOfMeasure: 'each', costPrice: 0, sellingPrice: 0 });
    onShowToast?.(`Product ${newProduct.name} added successfully`, 'success');
  };


  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.barcode.includes(search)
  );

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const handlePrint = (sku: string) => {
    onShowToast?.(`Printing label for ${sku}`, 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-600" />
            Product Master
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Global catalog of SKUs, pricing, and inventory constraints.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Create SKU
        </button>
      </div>

      <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm flex flex-col">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by SKU, Name, or Barcode..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800 uppercase tracking-wider text-xs">
              <tr>
                <th className="w-10 px-4 py-3"></th>
                <th className="px-4 py-3 font-semibold text-slate-500 dark:text-slate-400">SKU / Item</th>
                <th className="px-4 py-3 font-semibold text-slate-500 dark:text-slate-400">Category</th>
                <th className="px-4 py-3 font-semibold text-slate-500 dark:text-slate-400 text-right">Avail. Stock</th>
                <th className="px-4 py-3 font-semibold text-slate-500 dark:text-slate-400 text-right">Total Stock</th>
                <th className="px-4 py-3 font-semibold text-slate-500 dark:text-slate-400">Status</th>
                <th className="px-4 py-3 font-semibold text-slate-500 dark:text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {filteredProducts.map(product => (
                <React.Fragment key={product.id}>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-3 text-center">
                      <button 
                        onClick={() => toggleRow(product.id)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400"
                      >
                        {expandedRow === product.id ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900 dark:text-white uppercase">{product.sku}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{product.name}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-700 dark:text-slate-300">{product.category}</div>
                      <div className="text-[10px] text-slate-400">{product.brand}</div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className={`font-semibold text-base ${product.availableStock <= product.reorderLevel ? 'text-amber-600 dark:text-amber-500' : 'text-slate-900 dark:text-white'}`}>
                        {product.availableStock}
                      </div>
                      <div className="text-[10px] text-slate-400 uppercase">{product.unit}</div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="text-slate-700 dark:text-slate-300 font-medium">
                        {product.currentStock}
                      </div>
                      {product.reservedStock > 0 && (
                        <div className="text-[10px] text-blue-500">Resv: {product.reservedStock}</div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        product.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  
                  {expandedRow === product.id && (
                    <tr className="bg-slate-50 dark:bg-[#0F172A]/50 border-b border-slate-200 dark:border-slate-800">
                      <td colSpan={7} className="px-4 py-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-10">
                          <div>
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1 mb-2">
                              <Info className="w-3 h-3" /> Identification
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-slate-500">Barcode:</span>
                                <span className="font-mono text-slate-900 dark:text-white">{product.barcode}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Weight:</span>
                                <span className="text-slate-900 dark:text-white">{product.weightKg} kg</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Dimensions:</span>
                                <span className="text-slate-900 dark:text-white">{product.dimensions || 'N/A'}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1 mb-2">
                              <DollarSign className="w-3 h-3" /> Financials
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-slate-500">Cost Price:</span>
                                <span className="text-slate-900 dark:text-white">${product.costPrice.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Selling Price:</span>
                                <span className="text-slate-900 dark:text-white">${product.sellingPrice.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Margin:</span>
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                                  {Math.round(((product.sellingPrice - product.costPrice) / product.sellingPrice) * 100)}%
                                </span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1 mb-2">
                              <AlertCircle className="w-3 h-3" /> Constraints
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-slate-500">Reorder Level:</span>
                                <span className="text-slate-900 dark:text-white">{product.reorderLevel} {product.unit}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">Deficit:</span>
                                <span className={product.availableStock < product.reorderLevel ? 'text-red-500' : 'text-slate-900 dark:text-white'}>
                                  {Math.max(0, product.reorderLevel - product.availableStock)} {product.unit}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-center border-l border-slate-200 dark:border-slate-700 pl-6">
                             <div className="text-center">
                               <div className="w-16 h-16 mx-auto mb-2 rounded border border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-300 dark:text-slate-600 bg-white dark:bg-slate-800">
                                  <Package className="w-8 h-8" />
                               </div>
                               <button onClick={() => handlePrint(product.sku)} className="text-xs text-blue-600 hover:underline">Print Label</button>
                             </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white">No products found</h3>
                    <p className="text-slate-500 mt-1">Try adjusting your search criteria</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-lg border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Add New Product</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Product Name</label>
                  <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">SKU</label>
                  <input required type="text" value={newProduct.sku} onChange={e => setNewProduct({...newProduct, sku: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <input type="text" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cost Price ($)</label>
                  <input type="number" step="0.01" value={newProduct.costPrice} onChange={e => setNewProduct({...newProduct, costPrice: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Selling Price ($)</label>
                  <input type="number" step="0.01" value={newProduct.sellingPrice} onChange={e => setNewProduct({...newProduct, sellingPrice: Number(e.target.value)})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
