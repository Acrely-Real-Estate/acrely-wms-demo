with open('src/components/layout/Sidebar.tsx', 'r') as f:
    content = f.read()
    content = content.replace('< className="w-4 h-4" />', '<ZetaIcon className="w-4 h-4" />')
with open('src/components/layout/Sidebar.tsx', 'w') as f:
    f.write(content)
