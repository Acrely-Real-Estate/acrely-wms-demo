import React, { useState } from 'react';
import { Warehouse } from '../../types';
import { Map, Layers, Plus, Filter, Warehouse as WarehouseIcon, LayoutGrid, Rows3, GripVertical, CheckCircle2, ChevronRight, ChevronDown, X, Printer, Barcode } from 'lucide-react';

interface LocationsViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  warehouses: Warehouse[];
}

export const LocationsView: React.FC<LocationsViewProps> = ({ warehouses , onShowToast}) => {
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>(warehouses[0]?.id || '');
  
  const [zones, setZones] = useState([
    { id: 'Z-01', name: 'Receiving Dock', type: 'Receiving', utilization: 45, isExpanded: true },
    { id: 'Z-02', name: 'Bulk Storage', type: 'Storage', utilization: 85, isExpanded: false },
    { id: 'Z-03', name: 'Fast Pick Area', type: 'Picking', utilization: 60, isExpanded: false },
    { id: 'Z-04', name: 'Cold Storage', type: 'Storage', utilization: 92, isExpanded: false },
  ]);

  const [aisles, setAisles] = useState([
    { id: 'A-01', zoneId: 'Z-02', name: 'Aisle 1', racks: 12, isExpanded: false },
    { id: 'A-02', zoneId: 'Z-02', name: 'Aisle 2', racks: 14, isExpanded: false },
    { id: 'A-03', zoneId: 'Z-03', name: 'Aisle 3', racks: 8, isExpanded: false },
  ]);

  const [bins, setBins] = useState([
    { id: 'B-01-A', aisleId: 'A-01', name: 'Bin 01-A', status: 'Full' },
    { id: 'B-01-B', aisleId: 'A-01', name: 'Bin 01-B', status: 'Empty' },
  ]);

  const [selectedLocation, setSelectedLocation] = useState<{ type: 'zone' | 'aisle' | 'bin', id: string, name: string } | null>({ type: 'zone', id: 'Z-01', name: 'Receiving Dock' });

  // Modals
  const [isAddZoneModalOpen, setIsAddZoneModalOpen] = useState(false);
  const [isAddBinModalOpen, setIsAddBinModalOpen] = useState(false);
  const [isLabelsModalOpen, setIsLabelsModalOpen] = useState(false);

  // Form State
  const [newZone, setNewZone] = useState({ name: '', type: 'Storage', code: '', utilization: 0 });
  const [newBin, setNewBin] = useState({ name: '', type: 'Shelf', parentAisle: 'A-01' });
  const [labelCodes, setLabelCodes] = useState<string[]>([]);

  const handleAddZoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZone.name || !newZone.code) return;
    
    setZones([...zones, {
      id: newZone.code,
      name: newZone.name,
      type: newZone.type,
      utilization: Number(newZone.utilization),
      isExpanded: false
    }]);
    setIsAddZoneModalOpen(false);
    setNewZone({ name: '', type: 'Storage', code: '', utilization: 0 });
    onShowToast?.(`Zone ${newZone.name} added successfully`, 'success');
  };

  const handleAddBinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBin.name) return;
    
    const id = `B-${Math.floor(Math.random() * 1000)}`;
    setBins([...bins, {
      id,
      aisleId: newBin.parentAisle,
      name: newBin.name,
      status: 'Empty'
    }]);
    setIsAddBinModalOpen(false);
    setNewBin({ name: '', type: 'Shelf', parentAisle: 'A-01' });
    onShowToast?.(`${newBin.type} ${newBin.name} added successfully`, 'success');
  };

  const handleGenerateLabels = () => {
    // Generate a set of labels based on current selection or all
    let codes: string[] = [];
    if (selectedLocation?.type === 'zone') {
      const zoneAisles = aisles.filter(a => a.zoneId === selectedLocation.id);
      zoneAisles.forEach(a => codes.push(a.id));
      bins.filter(b => zoneAisles.some(a => a.id === b.aisleId)).forEach(b => codes.push(b.id));
      if (codes.length === 0) codes.push(selectedLocation.id);
    } else if (selectedLocation?.type === 'aisle') {
      bins.filter(b => b.aisleId === selectedLocation.id).forEach(b => codes.push(b.id));
      if (codes.length === 0) codes.push(selectedLocation.id);
    } else if (selectedLocation?.type === 'bin') {
      codes.push(selectedLocation.id);
    } else {
      codes = ['Z-01', 'Z-02', 'A-01', 'A-02', 'B-01-A'];
    }
    
    setLabelCodes(codes);
    setIsLabelsModalOpen(true);
  };

  const toggleZone = (id: string) => {
    setZones(zones.map(z => z.id === id ? { ...z, isExpanded: !z.isExpanded } : z));
  };
  
  const toggleAisle = (id: string) => {
    setAisles(aisles.map(a => a.id === id ? { ...a, isExpanded: !a.isExpanded } : a));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Map className="w-6 h-6 text-indigo-600" />
            Location Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">Configure warehouse zones, aisles, racks, and bins</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            className="bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-slate-700 text-sm rounded-lg px-3 py-2 text-slate-700 dark:text-slate-200"
            value={selectedWarehouse}
            onChange={(e) => setSelectedWarehouse(e.target.value)}
          >
            {warehouses.map(w => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
          <button onClick={() => setIsAddZoneModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Add Zone
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Hierarchy Tree */}
        <div className="lg:col-span-1 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F172A]/50">
            <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-500" />
              Hierarchy
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 rounded-md">
                <WarehouseIcon className="w-4 h-4 text-indigo-500" />
                {warehouses.find(w => w.id === selectedWarehouse)?.name || 'Main Warehouse'}
              </div>
              
              <div className="pl-4 space-y-1 mt-2">
                {zones.map(zone => (
                  <div key={zone.id}>
                    <div 
                      className={`flex items-center gap-1.5 px-2 py-1.5 text-sm rounded-md cursor-pointer transition-colors ${
                        selectedLocation?.id === zone.id ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 font-medium' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                      onClick={() => setSelectedLocation({ type: 'zone', id: zone.id, name: zone.name })}
                    >
                      <button onClick={(e) => { e.stopPropagation(); toggleZone(zone.id); }} className="p-0.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
                        {zone.isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                      </button>
                      <LayoutGrid className="w-3.5 h-3.5 text-emerald-500" />
                      {zone.name}
                    </div>
                    
                    {zone.isExpanded && (
                      <div className="pl-6 space-y-1 mt-1 border-l ml-3 border-slate-200 dark:border-slate-700">
                        {aisles.filter(a => a.zoneId === zone.id).length > 0 ? aisles.filter(a => a.zoneId === zone.id).map(aisle => (
                          <div key={aisle.id}>
                            <div 
                              className={`flex items-center gap-1.5 px-2 py-1 text-sm rounded-md cursor-pointer transition-colors ${
                                selectedLocation?.id === aisle.id ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                              }`}
                              onClick={() => setSelectedLocation({ type: 'aisle', id: aisle.id, name: aisle.name })}
                            >
                              <button onClick={(e) => { e.stopPropagation(); toggleAisle(aisle.id); }} className="p-0.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
                                {aisle.isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              </button>
                              <Rows3 className="w-3.5 h-3.5 text-blue-500" />
                              {aisle.name}
                            </div>
                            
                            {aisle.isExpanded && (
                              <div className="pl-6 space-y-1 mt-1 border-l ml-3 border-slate-200 dark:border-slate-700">
                                {bins.filter(b => b.aisleId === aisle.id).map(bin => (
                                  <div 
                                    key={bin.id}
                                    className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded-md cursor-pointer transition-colors ${
                                      selectedLocation?.id === bin.id ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 font-medium' : 'text-slate-500 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                    }`}
                                    onClick={() => setSelectedLocation({ type: 'bin', id: bin.id, name: bin.name })}
                                  >
                                    <GripVertical className="w-3 h-3 text-orange-400" />
                                    {bin.name}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )) : (
                          <div className="px-2 py-1 text-xs text-slate-400 italic">No aisles</div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="lg:col-span-3 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F172A]/50 flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                {selectedLocation ? selectedLocation.name : 'Select a location'}
              </h2>
              {selectedLocation && (
                <p className="text-xs text-slate-500 mt-0.5 capitalize">{selectedLocation.type} • ID: {selectedLocation.id}</p>
              )}
            </div>
            
            {selectedLocation && (
              <div className="flex gap-2">
                <button onClick={handleGenerateLabels} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg transition-colors">
                  <Printer className="w-3.5 h-3.5" />
                  Generate Labels
                </button>
                <button onClick={() => setIsAddBinModalOpen(true)} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                  Add Shelf / Bin
                </button>
              </div>
            )}
          </div>
          
          <div className="p-6 flex-1 overflow-y-auto">
            {!selectedLocation ? (
              <div className="h-full flex items-center justify-center text-slate-400">
                Select a location from the hierarchy tree to view details
              </div>
            ) : (
              <div className="space-y-8">
                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 dark:bg-[#0F172A]/50 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-medium text-slate-500 mb-1">Utilization</p>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">
                        {selectedLocation.type === 'zone' ? zones.find(z => z.id === selectedLocation.id)?.utilization || 0 : 45}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mt-3">
                      <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${selectedLocation.type === 'zone' ? zones.find(z => z.id === selectedLocation.id)?.utilization || 0 : 45}%` }}></div>
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#0F172A]/50 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-medium text-slate-500 mb-1">Total Capacity</p>
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">
                      {selectedLocation.type === 'zone' ? '5,000' : '240'} <span className="text-sm font-normal text-slate-500">units</span>
                    </span>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#0F172A]/50 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-medium text-slate-500 mb-1">Status</p>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-medium mt-1">
                      <CheckCircle2 className="w-4 h-4" /> Active
                    </span>
                  </div>
                </div>

                {/* Sub-locations preview */}
                {selectedLocation.type !== 'bin' && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">
                      Contains {selectedLocation.type === 'zone' ? 'Aisles' : 'Bins'}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {(selectedLocation.type === 'zone' ? aisles.filter(a => a.zoneId === selectedLocation.id) : bins.filter(b => b.aisleId === selectedLocation.id)).map(item => (
                        <div key={item.id} className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/30 flex justify-between items-center">
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.name}</span>
                          <span className="text-xs text-slate-500">{item.id}</span>
                        </div>
                      ))}
                      {(selectedLocation.type === 'zone' ? aisles.filter(a => a.zoneId === selectedLocation.id) : bins.filter(b => b.aisleId === selectedLocation.id)).length === 0 && (
                        <div className="col-span-full p-4 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg text-center text-sm text-slate-500">
                          No items found inside this location.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Zone Modal */}
      {isAddZoneModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Add New Zone</h3>
              <button onClick={() => setIsAddZoneModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddZoneSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Zone Name</label>
                <input required type="text" value={newZone.name} onChange={e => setNewZone({...newZone, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" placeholder="e.g. Packing Station A" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Zone Code</label>
                  <input required type="text" value={newZone.code} onChange={e => setNewZone({...newZone, code: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" placeholder="e.g. Z-05" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
                  <select value={newZone.type} onChange={e => setNewZone({...newZone, type: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white">
                    <option>Receiving</option>
                    <option>Storage</option>
                    <option>Picking</option>
                    <option>Shipping</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setIsAddZoneModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Create Zone</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Bin Modal */}
      {isAddBinModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Add Shelf / Bin</h3>
              <button onClick={() => setIsAddBinModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddBinSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name / Code</label>
                <input required type="text" value={newBin.name} onChange={e => setNewBin({...newBin, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" placeholder="e.g. Bin 42-C" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Parent Aisle</label>
                  <select value={newBin.parentAisle} onChange={e => setNewBin({...newBin, parentAisle: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white">
                    {aisles.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
                  <select value={newBin.type} onChange={e => setNewBin({...newBin, type: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white">
                    <option>Shelf</option>
                    <option>Bin</option>
                    <option>Pallet Position</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setIsAddBinModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Generate Labels Modal */}
      {isLabelsModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Barcode className="w-5 h-5" /> Generated Location Labels
              </h3>
              <button onClick={() => setIsLabelsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between border-b border-slate-200 dark:border-slate-700">
              <span className="text-sm text-slate-600 dark:text-slate-300">{labelCodes.length} labels generated and ready for printing.</span>
              <button onClick={() => { onShowToast?.('Sent to printer', 'success'); setIsLabelsModalOpen(false); }} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2">
                <Printer className="w-4 h-4" /> Print Labels
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 grid grid-cols-2 md:grid-cols-3 gap-4">
              {labelCodes.map((code, i) => (
                <div key={i} className="border-2 border-slate-300 dark:border-slate-600 rounded-lg p-4 flex flex-col items-center justify-center bg-white dark:bg-slate-800">
                  <div className="w-full h-12 bg-slate-200 dark:bg-slate-700 rounded-sm mb-2 relative overflow-hidden">
                    {/* Fake barcode lines */}
                    <div className="absolute inset-y-0 left-2 w-1 bg-slate-800 dark:bg-slate-300" />
                    <div className="absolute inset-y-0 left-4 w-2 bg-slate-800 dark:bg-slate-300" />
                    <div className="absolute inset-y-0 left-7 w-1 bg-slate-800 dark:bg-slate-300" />
                    <div className="absolute inset-y-0 left-10 w-3 bg-slate-800 dark:bg-slate-300" />
                    <div className="absolute inset-y-0 left-14 w-1 bg-slate-800 dark:bg-slate-300" />
                    <div className="absolute inset-y-0 right-4 w-4 bg-slate-800 dark:bg-slate-300" />
                    <div className="absolute inset-y-0 right-10 w-2 bg-slate-800 dark:bg-slate-300" />
                  </div>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-lg tracking-widest">{code}</span>
                  <span className="text-[9px] text-slate-500 uppercase mt-1 tracking-wider text-center">Acrely WMS • Location ID</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
