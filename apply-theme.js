const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\itr-6-return-filing\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// Replace bright neon orange with the elegant terracotta brand color
content = content.replace(/bg-orange-500/g, 'bg-[#C15F3C]');
content = content.replace(/border-orange-500/g, 'border-[#C15F3C]');
content = content.replace(/text-orange-500/g, 'text-[#C15F3C]');

// Replace lighter shades with equivalent brand tint opacities
content = content.replace(/bg-orange-50\b/g, 'bg-[#C15F3C]/5');
content = content.replace(/hover:bg-orange-50\b/g, 'hover:bg-[#C15F3C]/10');
content = content.replace(/text-orange-50\b/g, 'text-white/90');

content = content.replace(/ring-orange-100\b/g, 'ring-[#C15F3C]/20');
content = content.replace(/border-orange-100\b/g, 'border-[#C15F3C]/20');
content = content.replace(/text-orange-100\b/g, 'text-white/80');

content = content.replace(/text-orange-400\b/g, 'text-[#C15F3C]/70');

fs.writeFileSync(path, content);
console.log('Successfully applied the brand theme to ITR-6!');
