import re

with open('src/components/views/ProductsView.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '''interface ProductsViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  products: Product[];
}''',
    '''interface ProductsViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  products: Product[];
  onAddProduct?: (p: Product) => void;
}'''
)

content = content.replace(
    'export const ProductsView: React.FC<ProductsViewProps> = ({ products , onShowToast}) => {',
    'export const ProductsView: React.FC<ProductsViewProps> = ({ products, onAddProduct, onShowToast }) => {'
)

# Insert modal state and functions
modal_code = '''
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
'''
content = content.replace(
    'const [expandedRow, setExpandedRow] = useState<string | null>(null);',
    'const [expandedRow, setExpandedRow] = useState<string | null>(null);\n' + modal_code
)

# Update the button
content = content.replace(
    '<button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">',
    '<button onClick={() => setIsAddModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">'
)

# Add the modal JSX before the closing </div>
modal_jsx = '''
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
'''
content = content.replace('import { \n  Package', 'import {\n  X, Package')
content = content.replace('    </div>\n  );\n};', modal_jsx + '\n    </div>\n  );\n};')

with open('src/components/views/ProductsView.tsx', 'w') as f:
    f.write(content)
