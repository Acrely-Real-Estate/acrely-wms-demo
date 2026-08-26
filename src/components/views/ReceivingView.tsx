import React, { useState } from 'react';
import { PurchaseOrder } from '../../types';
import { 
  ArrowDownToLine, Search, Filter, Truck, Package, CheckSquare, Barcode, Warehouse, RefreshCcw, FileText, ChevronRight, CheckCircle2, X
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

interface ReceivingViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  purchaseOrders: PurchaseOrder[];
  onUpdatePO?: (po: PurchaseOrder) => void;
  onReceive?: (poId: string, items: {productId: string, qty: number}[]) => void;
}

export const ReceivingView: React.FC<ReceivingViewProps> = ({ purchaseOrders, onUpdatePO, onReceive, onShowToast }) => {
  const { currentStep, nextStep: demoNextStep, isActive } = useDemo();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  
  // Workflow state
  const [workflowStep, setWorkflowStep] = useState<number>(0);
  const [qaResults, setQaResults] = useState<Record<string, 'pass' | 'fail'>>({});

  const filteredOrders = purchaseOrders.filter(o => 
    (o.poNumber.toLowerCase().includes(search.toLowerCase()) || 
     o.supplierName.toLowerCase().includes(search.toLowerCase())) &&
    (filterStatus === 'All' || o.status === filterStatus)
  );

  const startReceiving = (po: PurchaseOrder) => {
    setSelectedPO(po);
    setWorkflowStep(1); // 1: Truck Arrival, 2: Unload, 3: QA, 4: Barcode, 5: Putaway
    if (po.status === 'Sent' || po.status === 'Draft') {
      if (onUpdatePO) onUpdatePO({ ...po, status: 'Receiving' });
    }
  };

  const nextStep = () => {
    if (workflowStep === 5 && selectedPO) {
      if (onReceive) {
        onReceive(selectedPO.id, selectedPO.items.map(i => ({ productId: i.productId, qty: i.quantity })));
      } else if (onUpdatePO) {
        onUpdatePO({ ...selectedPO, status: 'Received' });
      }
      onShowToast?.(`PO ${selectedPO.poNumber} fully received and putaway tasks generated`, 'success');
      
      if (isActive && selectedPO.poNumber === 'PO-10482') {
        demoNextStep();
      }

      setSelectedPO(null);
      setWorkflowStep(0);
      setQaResults({});
    } else {
      setWorkflowStep(prev => prev + 1);
    }
  };

  const cancelWorkflow = () => {
    setSelectedPO(null);
    setWorkflowStep(0);
    setQaResults({});
  };

  const handleQaResult = (itemId: string, result: 'pass' | 'fail') => {
    setQaResults(prev => ({ ...prev, [itemId]: result }));
  };

  const renderWorkflow = () => {
    if (!selectedPO) return null;
    
    return (
      <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-[#0F172A]/50">
          <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            Receiving Workflow: {selectedPO.poNumber}
          </h2>
          <button onClick={cancelWorkflow} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          {[
            { step: 1, label: 'Truck Arrival', icon: Truck },
            { step: 2, label: 'Unload & Count', icon: Package },
            { step: 3, label: 'QA Check', icon: CheckSquare },
            { step: 4, label: 'Labels', icon: Barcode },
            { step: 5, label: 'Putaway', icon: Warehouse },
          ].map((s, i) => (
            <div key={s.step} className="flex flex-col items-center flex-1 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors ${
                workflowStep > s.step ? 'bg-emerald-500 text-white' : 
                workflowStep === s.step ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-900/30' : 
                'bg-slate-200 dark:bg-slate-700 text-slate-400'
              }`}>
                {workflowStep > s.step ? <CheckCircle2 className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
              </div>
              <span className={`text-xs mt-2 font-medium ${workflowStep >= s.step ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{s.label}</span>
              {i < 4 && <div className={`absolute top-5 left-[60%] w-full h-0.5 -z-0 ${workflowStep > s.step ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`} />}
            </div>
          ))}
        </div>

        <div className="p-8">
          {workflowStep === 1 && (
            <div className="text-center space-y-4 max-w-md mx-auto">
              <Truck className="w-16 h-16 text-indigo-500 mx-auto opacity-80" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Register Truck Arrival</h3>
              <p className="text-slate-500 text-sm">Verify the carrier details and dock assignment for PO {selectedPO.poNumber} from {selectedPO.supplierName}.</p>
              <div className="pt-4 space-y-4 text-left">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Carrier Name</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm dark:text-white" placeholder="e.g. FedEx Freight" defaultValue="Swift Transport" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Dock Door</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm dark:text-white">
                    <option>Dock 1 (Receiving)</option>
                    <option>Dock 2 (Receiving)</option>
                    <option>Dock 3 (Oversized)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {workflowStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Package className="w-5 h-5 text-indigo-500" /> Unload & Count
              </h3>
              <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                  <thead className="bg-slate-50 dark:bg-slate-800/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Product ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Expected</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Received Count</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {selectedPO.items.map(item => (
                      <tr key={item.productId}>
                        <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">{item.productId}</td>
                        <td className="px-4 py-3 text-sm text-slate-500">{item.quantity}</td>
                        <td className="px-4 py-3">
                          <input type="number" defaultValue={item.quantity} className="w-24 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded px-2 py-1 text-sm dark:text-white" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {workflowStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-indigo-500" /> Quality Assurance Check
              </h3>
              <div className="grid gap-4">
                {selectedPO.items.map(item => (
                  <div key={item.productId} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50/50 dark:bg-slate-800/30">
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">{item.productId}</div>
                      <div className="text-sm text-slate-500">Qty: {item.quantity} units</div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleQaResult(item.productId, 'pass')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${qaResults[item.productId] === 'pass' ? 'bg-emerald-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-emerald-500'}`}
                      >
                        Pass
                      </button>
                      <button 
                        onClick={() => handleQaResult(item.productId, 'fail')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${qaResults[item.productId] === 'fail' ? 'bg-red-500 text-white' : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-500'}`}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {workflowStep === 4 && (
            <div className="text-center space-y-6 max-w-md mx-auto">
              <Barcode className="w-16 h-16 text-indigo-500 mx-auto opacity-80" />
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Generate LPNs</h3>
                <p className="text-slate-500 text-sm mt-2">Generate License Plate Numbers (LPNs) and product labels for the received inventory.</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 font-mono text-sm border border-slate-200 dark:border-slate-700 space-y-2">
                {selectedPO.items.map((item, i) => (
                  <div key={item.productId} className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span>{item.productId}</span>
                    <span className="font-bold">LPN-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => onShowToast?.('Labels sent to printer', 'success')} className="w-full py-2 bg-slate-800 dark:bg-slate-700 text-white rounded-lg font-medium hover:bg-slate-900 dark:hover:bg-slate-600 transition-colors">
                Print All Labels
              </button>
            </div>
          )}

          {workflowStep === 5 && (
            <div className="text-center space-y-4 max-w-md mx-auto">
              <Warehouse className="w-16 h-16 text-emerald-500 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Ready for Putaway</h3>
              <p className="text-slate-500 text-sm">The received items have been labeled and are ready to be moved to their designated storage locations.</p>
              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg text-emerald-800 dark:text-emerald-400 text-sm text-left">
                System has automatically generated {selectedPO.items.length} putaway tasks optimized for travel distance.
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            {workflowStep > 1 && (
              <button onClick={() => setWorkflowStep(prev => prev - 1)} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                Back
              </button>
            )}
            <button onClick={nextStep} className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2">
              {workflowStep === 5 ? 'Complete Receiving' : 'Next Step'} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <ArrowDownToLine className="w-6 h-6 text-emerald-600" />
            Inbound Receiving
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Process deliveries from expected POs through QA to putaway.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onShowToast?.('Synced with ERP system', 'success')} className="px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> Sync ERP
          </button>
        </div>
      </div>

      {workflowStep > 0 ? renderWorkflow() : (
        <div className="bg-white dark:bg-[#1E293B] shadow-sm rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50 dark:bg-[#0F172A]/50">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search PO number or supplier..." 
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm rounded-lg px-3 py-2 text-slate-700 dark:text-slate-300 flex-1 sm:flex-none"
              >
                <option value="All">All Statuses</option>
                <option value="Sent">Expected (Sent)</option>
                <option value="Receiving">In Progress</option>
                <option value="Received">Completed</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">PO Number</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Supplier</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Expected</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredOrders.length > 0 ? filteredOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                          <FileText className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white">{po.poNumber}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{po.supplierName}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{new Date(po.expectedDeliveryDate || po.orderDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        po.status === 'Received' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        po.status === 'Receiving' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                        po.status === 'Sent' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {po.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {po.status !== 'Received' ? (
                        <button 
                          onClick={() => startReceiving(po)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50 text-sm font-medium rounded transition-colors"
                        >
                          {po.status === 'Receiving' ? 'Continue' : 'Start'}
                        </button>
                      ) : (
                        <span className="text-sm text-slate-400">Completed</span>
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                      No purchase orders found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
