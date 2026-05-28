const fs = require('fs');

const heroPath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration\\MoaAmendmentHero.tsx';
if (fs.existsSync(heroPath)) {
  let content = fs.readFileSync(heroPath, 'utf8');

  // Replace amber classes with the theme color
  content = content.replace(/from-amber-700/g, 'from-[#C15F3C]');
  content = content.replace(/to-amber-800/g, 'to-[#C15F3C]');
  content = content.replace(/bg-amber-700/g, 'bg-[#C15F3C]');
  content = content.replace(/hover:bg-amber-800/g, 'hover:bg-[#C15F3C]/90');
  content = content.replace(/text-amber-700/g, 'text-[#C15F3C]');
  content = content.replace(/hover:text-amber-800/g, 'hover:text-[#C15F3C]/90');
  
  content = content.replace(/bg-amber-50\/50/g, 'bg-[#C15F3C]/5');
  content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');
  content = content.replace(/bg-amber-600/g, 'bg-[#C15F3C]');
  content = content.replace(/focus:ring-amber-600/g, 'focus:ring-[#C15F3C]');
  
  content = content.replace(/border-amber-100/g, 'border-[#C15F3C]/20');
  content = content.replace(/text-amber-100/g, 'text-[#C15F3C]/80');
  
  content = content.replace(/"#b45309"/g, '"#C15F3C"'); // for razorpay theme color

  fs.writeFileSync(heroPath, content);
  console.log('Fixed theme for MOA Amendment Hero component!');
}
