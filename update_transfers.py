import re

with open('src/components/views/TransfersView.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '''  const transfers = [
    { id: 'TRF-9021', item: 'PROD-1029', from: 'WH-1 (A1-B2)', to: 'WH-2 (Receiving)', qty: 50, status: 'pending' },
    { id: 'TRF-9022', item: 'PROD-1030', from: 'WH-1 (B1-C1)', to: 'WH-1 (A1-A1)', qty: 100, status: 'in_transit' },
  ];''',
    '''  const [transfers, setTransfers] = useState([
    { id: 'TRF-9021', item: 'PROD-1029', from: 'WH-1 (A1-B2)', to: 'WH-2 (Receiving)', qty: 50, status: 'pending' },
    { id: 'TRF-9022', item: 'PROD-1030', from: 'WH-1 (B1-C1)', to: 'WH-1 (A1-A1)', qty: 100, status: 'in_transit' },
  ]);'''
)

confirm_regex = r'<button\s+onClick=\{\(\)\s*=>\s*\{\s*onShowToast\?\(\'Transfer created\',\s*\'success\'\);\s*setIsCreating\(false\);\s*\}\}\s*className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">\s*Create Transfer\s*</button>'
content = re.sub(confirm_regex, '''<button 
                onClick={() => {
                  onShowToast?.('Transfer created', 'success');
                  setTransfers([...transfers, { id: `TRF-${Math.floor(Math.random() * 10000)}`, item: 'New Item', from: 'WH-1', to: 'WH-2', qty: 1, status: 'pending' }]);
                  setIsCreating(false);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
                Create Transfer
              </button>''', content)

with open('src/components/views/TransfersView.tsx', 'w') as f:
    f.write(content)
