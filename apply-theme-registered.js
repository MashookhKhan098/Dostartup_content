const fs = require('fs');

// 1. Update the Page File
const pagePath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\registered-office-change\\page.tsx';
if (fs.existsSync(pagePath)) {
  let content = fs.readFileSync(pagePath, 'utf8');

  // Replace amber colors
  content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');
  content = content.replace(/text-amber-700/g, 'text-[#C15F3C]');
  content = content.replace(/hover:text-amber-800/g, 'hover:text-[#C15F3C]/90');
  content = content.replace(/from-amber-600/g, 'from-[#C15F3C]');
  content = content.replace(/to-amber-700/g, 'to-[#C15F3C]');
  content = content.replace(/hover:from-amber-700/g, 'hover:from-[#C15F3C]/90');
  content = content.replace(/hover:to-amber-800/g, 'hover:to-[#C15F3C]/90');

  // Fix Layout of Pricing Section
  const oldPricing = `        <div className="mt-12">\n          <DynamicPricingSection category="registered-office-change" />\n        </div>`;
  const newPricing = `      </main>\n\n      <section className="bg-[#F4F3EE] py-8">\n        <DynamicPricingSection category="registered-office-change" />\n      </section>\n\n      <main className="max-w-[1180px] mx-auto px-6 pb-12">`;

  if (content.includes(oldPricing)) {
    content = content.replace(oldPricing, newPricing);
  } else if (content.includes(oldPricing.replace(/\n/g, '\r\n'))) {
    content = content.replace(oldPricing.replace(/\n/g, '\r\n'), newPricing.replace(/\n/g, '\r\n'));
  }

  fs.writeFileSync(pagePath, content);
}

// 2. Update the Hero Component File (if exists)
const heroPath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration\\RegisteredOfficeChangeHero.tsx';
if (fs.existsSync(heroPath)) {
  let content = fs.readFileSync(heroPath, 'utf8');

  // Assume it might be using either amber-700/800 or #9e4a2d
  content = content.replace(/text-\[#9e4a2d\]/g, 'text-[#C15F3C]');
  content = content.replace(/from-\[#9e4a2d\]/g, 'from-[#C15F3C]');
  content = content.replace(/to-\[#7f3b24\]/g, 'to-[#C15F3C]');
  content = content.replace(/bg-\[#9e4a2d\]/g, 'bg-[#C15F3C]');
  content = content.replace(/hover:bg-\[#7f3b24\]/g, 'hover:bg-[#C15F3C]/90');
  content = content.replace(/hover:text-\[#9e4a2d\]/g, 'hover:text-[#C15F3C]');
  content = content.replace(/ring-\[#9e4a2d\]/g, 'ring-[#C15F3C]');
  content = content.replace(/"#9e4a2d"/g, '"#C15F3C"'); // razorpay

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
  content = content.replace(/"#b45309"/g, '"#C15F3C"'); // razorpay amber

  fs.writeFileSync(heroPath, content);
}

console.log('Fixed theme and layout for Registered Office Change!');
