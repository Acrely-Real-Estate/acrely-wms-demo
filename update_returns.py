import re

with open('src/components/views/ReturnsView.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '''  const returns = [
    { id: 'RMA-10492', orderId: 'SO-9921', item: 'Widget Pro (PROD-1029)', qty: 2, reason: 'Defective', status: 'pending' },
    { id: 'RMA-10493', orderId: 'SO-9950', item: 'Widget Basic (PROD-1030)', qty: 1, reason: 'Wrong Item Shipped', status: 'pending' },
  ];''',
    '''  const [returns, setReturns] = useState([
    { id: 'RMA-10492', orderId: 'SO-9921', item: 'Widget Pro (PROD-1029)', qty: 2, reason: 'Defective', status: 'pending' },
    { id: 'RMA-10493', orderId: 'SO-9950', item: 'Widget Basic (PROD-1030)', qty: 1, reason: 'Wrong Item Shipped', status: 'pending' },
  ]);'''
)

confirm_regex = r'<button\s+onClick=\{\(\)\s*=>\s*\{\s*onShowToast\?\(\'Return processed successfully\',\s*\'success\'\);\s*setActiveReturn\(null\);\s*\}\}\s*className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors">\s*Confirm Processing\s*</button>'
content = re.sub(confirm_regex, '''<button 
                onClick={() => {
                  onShowToast?.('Return processed successfully', 'success');
                  setReturns(returns.filter(r => r.id !== activeReturn));
                  setActiveReturn(null);
                }}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors">
                Confirm Processing
              </button>''', content)

with open('src/components/views/ReturnsView.tsx', 'w') as f:
    f.write(content)
