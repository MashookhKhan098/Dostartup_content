const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\income-tax-efiling\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// Replace all amber variations with theme colors
content = content.replace(/hover:border-amber-200/g, 'hover:border-[#C15F3C]/40');
content = content.replace(/border-amber-200\/50/g, 'border-[#C15F3C]/20');
content = content.replace(/border-amber-200/g, 'border-[#C15F3C]/20');
content = content.replace(/border-amber-100/g, 'border-[#C15F3C]/10');

content = content.replace(/text-amber-900/g, 'text-[#C15F3C]');
content = content.replace(/text-amber-800/g, 'text-[#C15F3C]');
content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');
content = content.replace(/text-amber-200/g, 'text-white/80');

content = content.replace(/bg-amber-600/g, 'bg-gradient-to-br from-[#C15F3C] to-[#A94E30]');
content = content.replace(/bg-amber-100/g, 'bg-[#FDF1EC]');
content = content.replace(/bg-amber-50/g, 'bg-[#FDF1EC]');

fs.writeFileSync(path, content);
console.log('Successfully applied theme colors to income-tax-efiling page!');
