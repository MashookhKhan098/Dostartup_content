const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\tds-return-filing\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// Amber replacements
content = content.replace(/text-amber-800/g, 'text-[#C15F3C]');
content = content.replace(/bg-amber-50\b/g, 'bg-[#C15F3C]/5');
content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');
content = content.replace(/hover:border-amber-200/g, 'hover:border-[#C15F3C]');
content = content.replace(/bg-amber-500/g, 'bg-[#C15F3C]');
content = content.replace(/text-amber-500/g, 'text-[#C15F3C]');
content = content.replace(/bg-amber-100/g, 'bg-[#C15F3C]/10');
content = content.replace(/border-amber-200/g, 'border-[#C15F3C]/30');
content = content.replace(/text-amber-900/g, 'text-[#C15F3C]');
content = content.replace(/text-amber-700/g, 'text-[#C15F3C]');
content = content.replace(/hover:bg-amber-50\b/g, 'hover:bg-[#C15F3C]/5');

// Red replacements (penalty box)
content = content.replace(/bg-red-50\b/g, 'bg-[#C15F3C]/5');
content = content.replace(/border-red-100/g, 'border-[#C15F3C]/20');
content = content.replace(/text-red-900/g, 'text-[#C15F3C]');
content = content.replace(/text-red-700/g, 'text-[#C15F3C]');
content = content.replace(/text-red-600\/60/g, 'text-[#C15F3C]/60');

fs.writeFileSync(path, content);
console.log('Successfully applied theme to TDS Return Filing!');
