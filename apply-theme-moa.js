const fs = require('fs');

// 1. Update the Page File
const pagePath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\moa-amendment\\page.tsx';
if (fs.existsSync(pagePath)) {
  let content = fs.readFileSync(pagePath, 'utf8');

  // Replace dark brown colors
  content = content.replace(/text-\[#9e4a2d\]/g, 'text-[#C15F3C]');
  content = content.replace(/from-\[#9e4a2d\]/g, 'from-[#C15F3C]');
  content = content.replace(/to-\[#7f3b24\]/g, 'to-[#C15F3C]');
  content = content.replace(/hover:from-\[#7f3b24\]/g, 'hover:from-[#C15F3C]/90');
  content = content.replace(/hover:to-\[#5c2a1a\]/g, 'hover:to-[#C15F3C]/90');

  // Replace amber colors
  content = content.replace(/text-amber-800/g, 'text-[#C15F3C]');
  content = content.replace(/text-amber-600/g, 'text-[#C15F3C]');
  content = content.replace(/bg-amber-600/g, 'bg-[#C15F3C]');
  content = content.replace(/bg-amber-500/g, 'bg-[#C15F3C]');
  content = content.replace(/bg-amber-100/g, 'bg-[#C15F3C]/10');
  content = content.replace(/bg-amber-50\b/g, 'bg-[#C15F3C]/5');
  content = content.replace(/border-amber-600/g, 'border-[#C15F3C]');
  content = content.replace(/border-amber-200/g, 'border-[#C15F3C]/30');
  content = content.replace(/hover:border-amber-200/g, 'hover:border-[#C15F3C]');
  content = content.replace(/hover:bg-amber-800/g, 'hover:bg-[#C15F3C]/90');

  // Standardize Pricing Layout (if it's in a max-w wrapper)
  const oldPricing = `<div className="max-w-[1240px] mx-auto px-6 mb-4">\n        <DynamicPricingSection category="moa-amendment" />\n      </div>`;
  const newPricing = `<section className="bg-[#F4F3EE] py-8">\n        <DynamicPricingSection category="moa-amendment" />\n      </section>`;

  if (content.includes(oldPricing)) {
    content = content.replace(oldPricing, newPricing);
  } else if (content.includes(oldPricing.replace(/\n/g, '\r\n'))) {
    content = content.replace(oldPricing.replace(/\n/g, '\r\n'), newPricing.replace(/\n/g, '\r\n'));
  }
  
  // Standardize Pricing Layout (if it's in a nested sidebar layout)
  const nestedPricing = `            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">\r
               <DynamicPricingSection category="moa-amendment" />\r
            </div>`;
  const nestedPricingUnix = nestedPricing.replace(/\r/g, '');
  if (content.includes(nestedPricing)) {
    content = content.replace(nestedPricing, '');
  } else if (content.includes(nestedPricingUnix)) {
    content = content.replace(nestedPricingUnix, '');
  }

  const faqSection = `<div className="mt-12">\r
          <FAQAccordion`;
  const faqSectionUnix = faqSection.replace(/\r/g, '');
  const newPricingSection = `<section className="bg-[#F4F3EE] py-8">\r
          <DynamicPricingSection category="moa-amendment" />\r
        </section>\r
\r
        <div className="mt-12">\r
          <FAQAccordion`;
  const newPricingSectionUnix = newPricingSection.replace(/\r/g, '');

  if (content.includes(faqSection) && !content.includes('<section className="bg-[#F4F3EE] py-8">\r\n          <DynamicPricingSection')) {
    content = content.replace(faqSection, newPricingSection);
  } else if (content.includes(faqSectionUnix) && !content.includes('<section className="bg-[#F4F3EE] py-8">\n          <DynamicPricingSection')) {
    content = content.replace(faqSectionUnix, newPricingSectionUnix);
  }

  fs.writeFileSync(pagePath, content);
}

// 2. Update the Hero Component File (if exists)
const heroPath = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration\\MoaAmendmentHero.tsx';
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

console.log('Fixed theme and layout for MOA Amendment!');
