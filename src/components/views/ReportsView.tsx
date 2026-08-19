import React, { useState } from 'react';
import { DEMO_MODE } from '../../config';
import { DemoBadge } from '../demo/DemoBadge';
import { FileText, TrendingUp, BarChart3, Clock, PackageCheck, AlertTriangle, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

interface ReportsViewProps { onShowToast?: (msg: string, type?: 'success'|'error') => void; }

export const ReportsView: React.FC<ReportsViewProps> = ({ onShowToast }) => {
  const [activeReport, setActiveReport] = useState<'fulfillment' | 'inventory' | 'activity'>('fulfillment');

  const handleExportCSV = () => {
    onShowToast?.('Report data exported to CSV', 'success');
  };

  const fulfillmentData = [
    { name: 'Mon', fillRate: 98, orders: 120 },
    { name: 'Tue', fillRate: 99, orders: 132 },
    { name: 'Wed', fillRate: 95, orders: 150 },
    { name: 'Thu', fillRate: 97, orders: 145 },
    { name: 'Fri', fillRate: 99, orders: 180 },
    { name: 'Sat', fillRate: 100, orders: 90 },
    { name: 'Sun', fillRate: 100, orders: 85 },
  ];

  const inventoryData = [
    { name: 'Fast Pick', value: 45000 },
    { name: 'Bulk A', value: 120000 },
    { name: 'Bulk B', value: 85000 },
    { name: 'Cold', value: 30000 },
    { name: 'Hazardous', value: 15000 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
            Reports & Analytics
            {DEMO_MODE && <DemoBadge label="DEMO REPORT" />}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Warehouse performance, inventory valuation, and activity metrics.
          </p>
        </div>
        <button onClick={handleExportCSV} className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="flex border-b border-slate-200 dark:border-slate-800">
        <button 
          onClick={() => setActiveReport('fulfillment')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeReport === 'fulfillment' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
        >
          Fulfillment Performance
        </button>
        <button 
          onClick={() => setActiveReport('inventory')}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeReport === 'inventory' ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
        >
          Inventory Valuation
        </button>
      </div>

      {activeReport === 'fulfillment' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Fill Rate</p>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">98.4%</h3>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4">+1.2% from last week</p>
            </div>
            <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Avg Order Cycle Time</p>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">42m</h3>
                </div>
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                  <Clock className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4">-5m from last week</p>
            </div>
            <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Shipped Lines</p>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">4,281</h3>
                </div>
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                  <PackageCheck className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4">Past 7 days</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Orders vs Fill Rate (7 Days)</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={fulfillmentData}>
                  <defs>
                    <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis yAxisId="right" orientation="right" domain={[90, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area yAxisId="left" type="monotone" dataKey="orders" stroke="#4F46E5" strokeWidth={2} fillOpacity={1} fill="url(#colorOrders)" name="Total Orders" />
                  <Line yAxisId="right" type="monotone" dataKey="fillRate" stroke="#10B981" strokeWidth={2} dot={{r: 4, strokeWidth: 2}} name="Fill Rate %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeReport === 'inventory' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1E293B] rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Inventory Value by Zone ($)</h3>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-lg bg-slate-50 dark:bg-[#0F172A]/50">
                Total: $295,000
              </h2>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={inventoryData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.2} />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} width={100} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                    cursor={{fill: '#334155', opacity: 0.1}}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
                  />
                  <Bar dataKey="value" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
