import React, { useState } from 'react';
import { Product } from '../../types';
import { Barcode, Search, Printer, Download, Copy, RefreshCw, X, Plus, CheckSquare, Settings2, Box, Package } from 'lucide-react';

interface BarcodeCenterViewProps { 
  onShowToast?: (msg: string, type?: 'success'|'error') => void; 
  products: Product[];
}

export const BarcodeCenterView: React.FC<BarcodeCenterViewProps> = ({ onShowToast, products }) => {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.barcode.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredProducts.length && filteredProducts.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredProducts.map(p => p.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handlePrintSelected = () => {
    if (selectedIds.size === 0) {
      onShowToast?.('No barcodes selected to print', 'error');
      return;
    }
    onShowToast?.(`Sent ${selectedIds.size} labels to default printer`, 'success');
  };

  const generateNewBarcode = (id: string) => {
    onShowToast?.('Successfully generated new barcode', 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Barcode className="w-6 h-6 text-indigo-600" />
            Barcode Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage, generate, and print product and location barcodes.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button 
            onClick={handlePrintSelected}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors shadow-sm ${
              selectedIds.size > 0 
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Printer className="w-4 h-4" />
            Print Selected ({selectedIds.size})
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Side: List */}
        <div className="flex-1 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[600px]">
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-[#0F172A]/50">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by SKU, Name, or Barcode..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
            </div>
            <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 rounded-lg">
              <Settings2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-white dark:bg-[#1E293B] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-4 w-12">
                    <input 
                      type="checkbox" 
                      checked={selectedIds.size > 0 && selectedIds.size === filteredProducts.length}
                      onChange={toggleSelectAll}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 bg-transparent"
                    />
                  </th>
                  <th className="px-4 py-4 font-medium text-slate-500 dark:text-slate-400">SKU</th>
                  <th className="px-4 py-4 font-medium text-slate-500 dark:text-slate-400">Product Name</th>
                  <th className="px-4 py-4 font-medium text-slate-500 dark:text-slate-400">Barcode</th>
                  <th className="px-4 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredProducts.map(p => (
                  <tr 
                    key={p.id} 
                    onClick={() => setActiveProduct(p)}
                    className={`cursor-pointer transition-colors ${activeProduct?.id === p.id ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                  >
                    <td className="px-4 py-4" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={selectedIds.has(p.id)}
                        onChange={() => toggleSelect(p.id)}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 bg-transparent"
                      />
                    </td>
                    <td className="px-4 py-4 font-medium text-slate-900 dark:text-white font-mono">{p.sku}</td>
                    <td className="px-4 py-4 text-slate-600 dark:text-slate-300">{p.name}</td>
                    <td className="px-4 py-4 font-mono text-slate-500 dark:text-slate-400">{p.barcode || 'N/A'}</td>
                    <td className="px-4 py-4">
                      {p.barcode ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Preview */}
        {activeProduct && (
          <div className="w-full lg:w-96 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col shrink-0">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Printer className="w-4 h-4 text-slate-400" /> Label Preview
              </h3>
              <button onClick={() => setActiveProduct(null)} className="text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 p-1 rounded-md">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 flex-1 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/50">
              
              {/* Actual Label Visual */}
              <div className="bg-white p-6 shadow-md rounded-lg w-full max-w-[300px] border border-slate-200">
                <div className="text-center mb-4">
                  <div className="font-bold text-gray-900 text-lg uppercase tracking-wider">{activeProduct.sku}</div>
                  <div className="text-xs text-gray-500 mt-1 line-clamp-2">{activeProduct.name}</div>
                </div>
                
                <div className="flex justify-center mb-2">
                  {/* Fake Barcode SVG */}
                  <svg className="w-full h-16" preserveAspectRatio="none" viewBox="0 0 200 50">
                    <rect x="10" y="0" width="3" height="50" fill="black" />
                    <rect x="18" y="0" width="6" height="50" fill="black" />
                    <rect x="28" y="0" width="2" height="50" fill="black" />
                    <rect x="33" y="0" width="5" height="50" fill="black" />
                    <rect x="42" y="0" width="3" height="50" fill="black" />
                    <rect x="50" y="0" width="8" height="50" fill="black" />
                    <rect x="62" y="0" width="2" height="50" fill="black" />
                    <rect x="68" y="0" width="4" height="50" fill="black" />
                    <rect x="75" y="0" width="3" height="50" fill="black" />
                    <rect x="82" y="0" width="5" height="50" fill="black" />
                    <rect x="91" y="0" width="2" height="50" fill="black" />
                    <rect x="96" y="0" width="7" height="50" fill="black" />
                    <rect x="108" y="0" width="4" height="50" fill="black" />
                    <rect x="116" y="0" width="3" height="50" fill="black" />
                    <rect x="122" y="0" width="6" height="50" fill="black" />
                    <rect x="131" y="0" width="2" height="50" fill="black" />
                    <rect x="137" y="0" width="5" height="50" fill="black" />
                    <rect x="146" y="0" width="3" height="50" fill="black" />
                    <rect x="153" y="0" width="8" height="50" fill="black" />
                    <rect x="165" y="0" width="2" height="50" fill="black" />
                    <rect x="172" y="0" width="4" height="50" fill="black" />
                    <rect x="180" y="0" width="3" height="50" fill="black" />
                    <rect x="186" y="0" width="5" height="50" fill="black" />
                  </svg>
                </div>
                <div className="text-center font-mono text-sm tracking-widest text-gray-800">
                  {activeProduct.barcode || 'NO-BARCODE'}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between text-xs text-gray-500">
                  <span>ACRELY WMS</span>
                  <span>v2.1</span>
                </div>
              </div>
              
              <div className="mt-8 space-y-3 w-full max-w-[300px]">
                <button 
                  onClick={() => {
                    onShowToast?.(`Printed label for ${activeProduct.sku}`, 'success');
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
                >
                  <Printer className="w-4 h-4" /> Quick Print
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => onShowToast?.('Downloaded PDF format', 'success')} className="flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm">
                    <Download className="w-4 h-4" /> PDF
                  </button>
                  <button onClick={() => {
                     navigator.clipboard.writeText(activeProduct.barcode);
                     onShowToast?.('Barcode copied to clipboard', 'success');
                  }} className="flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm">
                    <Copy className="w-4 h-4" /> Copy
                  </button>
                </div>
                
                {!activeProduct.barcode && (
                  <button 
                    onClick={() => generateNewBarcode(activeProduct.id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-dashed border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 rounded-lg transition-colors mt-4 text-sm font-medium"
                  >
                    <RefreshCw className="w-4 h-4" /> Generate New Barcode
                  </button>
                )}
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};
