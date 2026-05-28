const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\din-reactivation\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// Replace dark brown colors with the standard terracotta theme
content = content.replace(/text-\[#9e4a2d\]/g, 'text-[#C15F3C]');
content = content.replace(/from-\[#9e4a2d\]/g, 'from-[#C15F3C]');
content = content.replace(/to-\[#7f3b24\]/g, 'to-[#C15F3C]');
content = content.replace(/hover:from-\[#7f3b24\]/g, 'hover:from-[#C15F3C]/90');
content = content.replace(/hover:to-\[#5c2a1a\]/g, 'hover:to-[#C15F3C]/90');

// Replace amber-600 icons
content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');

// Standardize Pricing Layout
const oldPricing = `<div className="max-w-[1240px] mx-auto px-6 mb-4">
        <DynamicPricingSection category="din-reactivation" />
      </div>`;
const newPricing = `<section className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="din-reactivation" />
      </section>`;

if (content.includes(oldPricing)) {
  content = content.replace(oldPricing, newPricing);
} else if (content.includes(oldPricing.replace(/\n/g, '\r\n'))) {
  content = content.replace(oldPricing.replace(/\n/g, '\r\n'), newPricing.replace(/\n/g, '\r\n'));
}

fs.writeFileSync(path, content);
console.log('Fixed theme and layout for DIN Reactivation!');
