const fs = require('fs');

const content = fs.readFileSync('src/types/index.ts', 'utf8');
const wmsMatch = content.match(/export type WmsModule =([\s\S]*?);/);
const modules = wmsMatch[1].split('|').map(s => s.trim().replace(/'/g, '')).filter(Boolean);

console.log(modules);
