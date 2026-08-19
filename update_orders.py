import re

with open('src/components/views/OrdersView.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '''interface OrdersViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  salesOrders: SalesOrder[];
}''',
    '''interface OrdersViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'error') => void;
  salesOrders: SalesOrder[];
  onUpdateOrder?: (order: SalesOrder) => void;
}'''
)

content = content.replace(
    'export const OrdersView: React.FC<OrdersViewProps> = ({ salesOrders , onShowToast}) => {',
    'export const OrdersView: React.FC<OrdersViewProps> = ({ salesOrders, onUpdateOrder, onShowToast }) => {'
)

# Replace the fake Release to Picking with a functional one
content = re.sub(
    r'<button\s+onClick=\{\(\)\s*=>\s*onShowToast\?\(\x27Order released to picking\x27,\s*\x27success\x27\)\}\s*className="inline-flex items-center gap-1\.5 px-3 py-1\.5 bg-indigo-50 text-indigo-700[^>]+>\s*Release to Picking\s*</button>',
    '''<button 
      onClick={() => {
        if (onUpdateOrder) onUpdateOrder({ ...order, status: 'Picking' });
        onShowToast?.(`Order ${order.orderNumber} released to picking`, 'success');
      }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50 text-sm font-medium rounded transition-colors"
    >
      Release to Picking
    </button>''',
    content
)

with open('src/components/views/OrdersView.tsx', 'w') as f:
    f.write(content)
