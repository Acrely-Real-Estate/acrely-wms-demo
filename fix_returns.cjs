const fs = require('fs');
let content = fs.readFileSync('src/components/views/ReturnsView.tsx', 'utf8');

// Add interface and onShowToast prop
content = content.replace('export const ReturnsView: React.FC = () => {', `interface ReturnsViewProps { onShowToast?: (msg: string, type?: 'success'|'error') => void; }\n\nexport const ReturnsView: React.FC<ReturnsViewProps> = ({ onShowToast }) => {`);

// Add selected state
content = content.replace('const [activeReturn, setActiveReturn] = useState<string | null>(null);', `const [activeReturn, setActiveReturn] = useState<string | null>(null);\n  const [selectedAction, setSelectedAction] = useState<string | null>(null);`);

// Make action buttons clickable
content = content.replace(/<button className="flex flex-col items-center justify-center p-6 border-2 border-emerald-200 /g, `<button onClick={() => { setSelectedAction('stock'); onShowToast?.('Selected: Return to Stock'); }} className={\`flex flex-col items-center justify-center p-6 border-2 transition-colors \${selectedAction === 'stock' ? 'border-emerald-500 bg-emerald-100' : 'border-emerald-200'} `);

content = content.replace(/<button className="flex flex-col items-center justify-center p-6 border-2 border-amber-200 /g, `<button onClick={() => { setSelectedAction('quarantine'); onShowToast?.('Selected: Quarantine'); }} className={\`flex flex-col items-center justify-center p-6 border-2 transition-colors \${selectedAction === 'quarantine' ? 'border-amber-500 bg-amber-100' : 'border-amber-200'} `);

content = content.replace(/<button className="flex flex-col items-center justify-center p-6 border-2 border-red-200 /g, `<button onClick={() => { setSelectedAction('scrap'); onShowToast?.('Selected: Scrap / Dispose'); }} className={\`flex flex-col items-center justify-center p-6 border-2 transition-colors \${selectedAction === 'scrap' ? 'border-red-500 bg-red-100' : 'border-red-200'} `);

// Make confirm disposition work
content = content.replace(/<button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm">/, `<button onClick={() => { if (!selectedAction) { onShowToast?.('Please select a disposition action', 'error'); return; } onShowToast?.('Disposition confirmed successfully', 'success'); setActiveReturn(null); setSelectedAction(null); }} className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-sm">`);

fs.writeFileSync('src/components/views/ReturnsView.tsx', content);
