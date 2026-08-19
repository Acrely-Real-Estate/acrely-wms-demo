import React, { useState } from 'react';
import { Warehouse, StaffMember } from '../../types';
import { CheckSquare, Search, Eye, Plus, Play, Save, CheckCircle2, AlertTriangle, X } from 'lucide-react';

interface CycleCount {
  id: string;
  warehouseId: string;
  location: string;
  assignedTo: string;
  skus: number;
  expected: number;
  counted: number | null;
  variance: number | null;
  status: 'Scheduled' | 'In Progress' | 'Completed';
  dueDate: string;
}

interface CycleCountViewProps { 
  onShowToast?: (msg: string, type?: 'success'|'error') => void;
  warehouses: Warehouse[];
  staffMembers: StaffMember[];
}

export const CycleCountView: React.FC<CycleCountViewProps> = ({ onShowToast, warehouses, staffMembers }) => {
  const [counts, setCounts] = useState<CycleCount[]>([
    { id: 'CC-2026-014', warehouseId: warehouses[0]?.id || 'W1', location: 'A-01-01', assignedTo: staffMembers[0]?.name || 'James', skus: 18, expected: 420, counted: 418, variance: -2, status: 'Completed', dueDate: 'Aug 18, 2026' },
    { id: 'CC-2026-015', warehouseId: warehouses[1]?.id || 'W2', location: 'B-04-02', assignedTo: staffMembers[1]?.name || 'Emily', skus: 12, expected: 265, counted: null, variance: null, status: 'In Progress', dueDate: 'Aug 18, 2026' },
    { id: 'CC-2026-016', warehouseId: warehouses[0]?.id || 'W1', location: 'C-02-05', assignedTo: staffMembers[2]?.name || 'Daniel', skus: 9, expected: 180, counted: null, variance: null, status: 'Scheduled', dueDate: 'Aug 19, 2026' },
  ]);

  const [activeCount, setActiveCount] = useState<CycleCount | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [scheduleForm, setScheduleForm] = useState({
    warehouseId: warehouses[0]?.id || '',
    location: '',
    assignedTo: staffMembers[0]?.id || '',
    dueDate: '',
    reason: ''
  });

  const getWarehouseName = (id: string) => warehouses.find(w => w.id === id)?.name || id;

  const filteredCounts = counts.filter(c => 
    c.id.toLowerCase().includes(search.toLowerCase()) || 
    getWarehouseName(c.warehouseId).toLowerCase().includes(search.toLowerCase()) ||
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleScheduleCount = (e: React.FormEvent) => {
    e.preventDefault();
    const assignedUser = staffMembers.find(s => s.id === scheduleForm.assignedTo)?.name || 'Unknown';
    const newCount: CycleCount = {
      id: `CC-${new Date().getFullYear()}-${String(counts.length + 14).padStart(3, '0')}`,
      warehouseId: scheduleForm.warehouseId,
      location: scheduleForm.location,
      assignedTo: assignedUser,
      skus: Math.floor(Math.random() * 20) + 5,
      expected: Math.floor(Math.random() * 500) + 50,
      counted: null,
      variance: null,
      status: 'Scheduled',
      dueDate: scheduleForm.dueDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    
    setCounts([newCount, ...counts]);
    setIsScheduleModalOpen(false);
    onShowToast?.(`Cycle count ${newCount.id} scheduled successfully`, 'success');
  };

  const updateStatus = (id: string, status: CycleCount['status']) => {
    setCounts(counts.map(c => {
      if (c.id === id) {
        if (status === 'Completed') {
          const counted = c.expected - Math.floor(Math.random() * 5); // Simulate a small variance
          return { ...c, status, counted, variance: counted - c.expected };
        }
        return { ...c, status };
      }
      return c;
    }));
    setActiveCount(null);
    onShowToast?.(`Cycle count ${id} marked as ${status}`, 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-indigo-600" />
            Cycle Counting
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Schedule and perform physical inventory audits.
          </p>
        </div>
        <button 
          onClick={() => setIsScheduleModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Schedule Count
        </button>
      </div>

      {/* Main Content */}
      {!activeCount ? (
        <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-[#0F172A]/50">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search counts..." 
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
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Count ID</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Warehouse</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Location</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Assignee</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Status</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">Variance</th>
                  <th className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredCounts.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{c.id}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{getWarehouseName(c.warehouseId)}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-mono">{c.location}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{c.assignedTo}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        c.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        c.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {c.variance !== null ? (
                        <span className={`font-medium ${
                          c.variance < 0 ? 'text-red-600 dark:text-red-400' : 
                          c.variance > 0 ? 'text-blue-600 dark:text-blue-400' : 
                          'text-green-600 dark:text-green-400'
                        }`}>
                          {c.variance > 0 ? '+' : ''}{c.variance}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setActiveCount(c)} className="text-indigo-600 hover:text-indigo-900 font-medium text-sm flex items-center justify-end gap-1 ml-auto">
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
                Cycle Count {activeCount.id}
              </h2>
              <div className="text-sm text-slate-500 mt-1">
                Assigned to {activeCount.assignedTo} • Due {activeCount.dueDate}
              </div>
            </div>
            <button onClick={() => setActiveCount(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
             <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
               <div className="text-sm text-slate-500 mb-1">Warehouse</div>
               <div className="font-semibold text-slate-900 dark:text-white">{getWarehouseName(activeCount.warehouseId)}</div>
             </div>
             <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
               <div className="text-sm text-slate-500 mb-1">Location / Zone</div>
               <div className="font-semibold text-slate-900 dark:text-white font-mono">{activeCount.location}</div>
             </div>
             <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
               <div className="text-sm text-slate-500 mb-1">Unique SKUs</div>
               <div className="font-semibold text-slate-900 dark:text-white">{activeCount.skus}</div>
             </div>
             <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
               <div className="text-sm text-slate-500 mb-1">Expected Units</div>
               <div className="font-semibold text-slate-900 dark:text-white">{activeCount.expected}</div>
             </div>
          </div>
          
          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            {activeCount.status === 'Scheduled' && (
               <button onClick={() => updateStatus(activeCount.id, 'In Progress')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                 <Play className="w-4 h-4" /> Start Count
               </button>
            )}
            {activeCount.status === 'In Progress' && (
               <button onClick={() => updateStatus(activeCount.id, 'Completed')} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                 <CheckCircle2 className="w-4 h-4" /> Finalize Count
               </button>
            )}
            {activeCount.status === 'Completed' && (
               <div className="flex items-center gap-2 text-green-600 font-medium">
                 <CheckCircle2 className="w-5 h-5" /> Count Completed & Audited
               </div>
            )}
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1E293B] rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-indigo-500" />
                Schedule Cycle Count
              </h3>
              <button onClick={() => setIsScheduleModalOpen(false)} className="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleScheduleCount} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Warehouse</label>
                <select 
                  value={scheduleForm.warehouseId}
                  onChange={(e) => setScheduleForm({...scheduleForm, warehouseId: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location / Zone</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. A-01 or Zone B"
                  value={scheduleForm.location}
                  onChange={(e) => setScheduleForm({...scheduleForm, location: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Assignee</label>
                <select 
                  value={scheduleForm.assignedTo}
                  onChange={(e) => setScheduleForm({...scheduleForm, assignedTo: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg"
                >
                  {staffMembers.map(s => <option key={s.id} value={s.id}>{s.name} - {s.role}</option>)}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Due Date</label>
                <input 
                  type="date" 
                  required
                  value={scheduleForm.dueDate}
                  onChange={(e) => setScheduleForm({...scheduleForm, dueDate: e.target.value})}
                  className="w-full px-3 py-2 bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button type="button" onClick={() => setIsScheduleModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium">
                  Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
