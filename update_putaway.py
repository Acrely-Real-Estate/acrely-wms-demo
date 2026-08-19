import re

with open('src/components/views/PutawayView.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '''  const [tasks] = useState<PutawayTask[]>([
    { id: 'PT-1001', lpn: 'LPN-998822', item: 'Widget A', qty: 100, suggestedLocation: 'A1-B2-S1', status: 'pending' },
    { id: 'PT-1002', lpn: 'LPN-998823', item: 'Widget B', qty: 50, suggestedLocation: 'A1-B2-S2', status: 'pending' },
    { id: 'PT-1003', lpn: 'LPN-998824', item: 'Widget C', qty: 200, suggestedLocation: 'B3-A1-S1', status: 'in_progress' },
  ]);''',
    '''  const [tasks, setTasks] = useState<PutawayTask[]>([
    { id: 'PT-1001', lpn: 'LPN-998822', item: 'Widget A', qty: 100, suggestedLocation: 'A1-B2-S1', status: 'pending' },
    { id: 'PT-1002', lpn: 'LPN-998823', item: 'Widget B', qty: 50, suggestedLocation: 'A1-B2-S2', status: 'pending' },
    { id: 'PT-1003', lpn: 'LPN-998824', item: 'Widget C', qty: 200, suggestedLocation: 'B3-A1-S1', status: 'in_progress' },
  ]);'''
)

# Look for the confirm action and update state
confirm_regex = r'<button\s+onClick=\{\(\)\s*=>\s*\{\s*onShowToast\?\(\'Putaway confirmed successfully\',\s*\'success\'\);\s*setActiveTask\(null\);\s*\}\}\s*className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">\s*Confirm Putaway\s*</button>'
content = re.sub(confirm_regex, '''<button 
                onClick={() => {
                  onShowToast?.('Putaway confirmed successfully', 'success');
                  setTasks(tasks.filter(t => t.id !== activeTask.id));
                  setActiveTask(null);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors">
                Confirm Putaway
              </button>''', content)

with open('src/components/views/PutawayView.tsx', 'w') as f:
    f.write(content)
