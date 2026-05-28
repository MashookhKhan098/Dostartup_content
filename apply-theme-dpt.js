const fs = require('fs');

// 1. Update the Page File
const pagePath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\dpt-3-filing\\page.tsx';
if (fs.existsSync(pagePath)) {
  let content = fs.readFileSync(pagePath, 'utf8');

  // Replace dark brown colors
  content = content.replace(/text-\[#9e4a2d\]/g, 'text-[#C15F3C]');
  content = content.replace(/from-\[#9e4a2d\]/g, 'from-[#C15F3C]');
  content = content.replace(/to-\[#7f3b24\]/g, 'to-[#C15F3C]');
  content = content.replace(/hover:from-\[#7f3b24\]/g, 'hover:from-[#C15F3C]/90');
  content = content.replace(/hover:to-\[#5c2a1a\]/g, 'hover:to-[#C15F3C]/90');

  // Replace amber colors
  content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');
  content = content.replace(/bg-amber-600/g, 'bg-[#C15F3C]');
  content = content.replace(/border-amber-600/g, 'border-[#C15F3C]');
  content = content.replace(/hover:border-amber-200/g, 'hover:border-[#C15F3C]');

  // Standardize Pricing Layout
  const oldPricing = `<div className="max-w-[1240px] mx-auto px-6 mb-4">\n        <DynamicPricingSection category="dpt-3-filing" />\n      </div>`;
  const newPricing = `<section className="bg-[#F4F3EE] py-8">\n        <DynamicPricingSection category="dpt-3-filing" />\n      </section>`;

  if (content.includes(oldPricing)) {
    content = content.replace(oldPricing, newPricing);
  } else if (content.includes(oldPricing.replace(/\n/g, '\r\n'))) {
    content = content.replace(oldPricing.replace(/\n/g, '\r\n'), newPricing.replace(/\n/g, '\r\n'));
  }

  fs.writeFileSync(pagePath, content);
}

// 2. Update the Hero Component File
const heroPath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration\\Dpt3FilingHero.tsx';
if (fs.existsSync(heroPath)) {
  let content = fs.readFileSync(heroPath, 'utf8');

  content = content.replace(/text-\[#9e4a2d\]/g, 'text-[#C15F3C]');
  content = content.replace(/from-\[#9e4a2d\]/g, 'from-[#C15F3C]');
  content = content.replace(/to-\[#7f3b24\]/g, 'to-[#C15F3C]');
  content = content.replace(/bg-\[#9e4a2d\]/g, 'bg-[#C15F3C]');
  content = content.replace(/hover:bg-\[#7f3b24\]/g, 'hover:bg-[#C15F3C]/90');
  content = content.replace(/hover:text-\[#9e4a2d\]/g, 'hover:text-[#C15F3C]');
  content = content.replace(/ring-\[#9e4a2d\]/g, 'ring-[#C15F3C]');
  content = content.replace(/"#9e4a2d"/g, '"#C15F3C"'); // for razorpay

  fs.writeFileSync(heroPath, content);
}

console.log('Fixed theme and layout for DPT-3 Filing!');
