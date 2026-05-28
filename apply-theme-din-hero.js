const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration\\DinReactivationHero.tsx';
let content = fs.readFileSync(path, 'utf8');

// Replace dark brown colors with the standard terracotta theme
content = content.replace(/text-\[#9e4a2d\]/g, 'text-[#C15F3C]');
content = content.replace(/from-\[#9e4a2d\]/g, 'from-[#C15F3C]');
content = content.replace(/to-\[#7f3b24\]/g, 'to-[#C15F3C]');
content = content.replace(/bg-\[#9e4a2d\]/g, 'bg-[#C15F3C]');
content = content.replace(/hover:bg-\[#7f3b24\]/g, 'hover:bg-[#C15F3C]/90');
content = content.replace(/hover:text-\[#9e4a2d\]/g, 'hover:text-[#C15F3C]');
content = content.replace(/ring-\[#9e4a2d\]/g, 'ring-[#C15F3C]');
content = content.replace(/"#9e4a2d"/g, '"#C15F3C"'); // for the Razorpay theme color

fs.writeFileSync(path, content);
console.log('Fixed theme for DIN Reactivation Hero component!');
