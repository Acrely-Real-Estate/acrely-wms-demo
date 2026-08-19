import re

with open('src/components/views/SuppliersView.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    'export const SuppliersView: React.FC<{ suppliers: Supplier[], purchaseOrders: PurchaseOrder[] }> = ({ suppliers, purchaseOrders }) => {',
    '''export const SuppliersView: React.FC<{ suppliers: Supplier[], purchaseOrders: PurchaseOrder[], onAddSupplier?: (s: Supplier) => void, onShowToast?: (msg: string, type: 'success'|'error') => void }> = ({ suppliers, purchaseOrders, onAddSupplier, onShowToast }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({ name: '', code: '', email: '', phone: '', address: '' });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSupplier.name || !newSupplier.code) return;
    
    if (onAddSupplier) {
      onAddSupplier({
        id: `SUP-${Math.random().toString(36).substr(2, 9)}`,
        name: newSupplier.name,
        code: newSupplier.code,
        email: newSupplier.email || '',
        phone: newSupplier.phone || '',
        address: newSupplier.address || '',
        rating: 5
      });
    }
    setIsAddModalOpen(false);
    setNewSupplier({ name: '', code: '', email: '', phone: '', address: '' });
    onShowToast?.(`Supplier ${newSupplier.name} added successfully`, 'success');
  };
'''
)

content = content.replace(
    'import { Search, Building2, ExternalLink, Package } from \'lucide-react\';',
    'import { Search, Building2, ExternalLink, Package, Plus, X } from \'lucide-react\';'
)

content = content.replace(
    '''      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-6 h-6 text-indigo-600" />
          Suppliers
        </h1>
      </div>''',
    '''      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-6 h-6 text-indigo-600" />
          Suppliers
        </h1>
        <button onClick={() => setIsAddModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> Add Supplier
        </button>
      </div>'''
)

modal_jsx = '''
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-lg border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Add New Supplier</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Supplier Name</label>
                  <input required type="text" value={newSupplier.name} onChange={e => setNewSupplier({...newSupplier, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Code</label>
                  <input required type="text" value={newSupplier.code} onChange={e => setNewSupplier({...newSupplier, code: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input type="email" value={newSupplier.email} onChange={e => setNewSupplier({...newSupplier, email: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                  <input type="text" value={newSupplier.phone} onChange={e => setNewSupplier({...newSupplier, phone: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Save Supplier</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};'''

content = content.replace('    </div>\n  );\n};', modal_jsx)

with open('src/components/views/SuppliersView.tsx', 'w') as f:
    f.write(content)
