import re

with open('src/components/views/ReceivingView.tsx', 'r') as f:
    content = f.read()

# Update the interface
content = re.sub(
    r'interface ReceivingViewProps \{.*?\n\}',
    '''interface ReceivingViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  purchaseOrders: PurchaseOrder[];
  onUpdatePO?: (po: PurchaseOrder) => void;
}''',
    content,
    flags=re.DOTALL
)

# Update the signature
content = re.sub(
    r'export const ReceivingView: React\.FC<ReceivingViewProps> = \(\{ purchaseOrders , onShowToast\}\) => \{',
    'export const ReceivingView: React.FC<ReceivingViewProps> = ({ purchaseOrders, onUpdatePO, onShowToast }) => {',
    content
)

with open('src/components/views/ReceivingView.tsx', 'w') as f:
    f.write(content)
