const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\llp-form-11-filing\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove the DynamicPricingSection from the nested sidebar layout
const nestedPricing = `            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">\r
               <DynamicPricingSection category="llp-form-11-filing" />\r
            </div>`;
const nestedPricingUnix = nestedPricing.replace(/\r/g, '');

if (content.includes(nestedPricing)) {
  content = content.replace(nestedPricing, '');
} else if (content.includes(nestedPricingUnix)) {
  content = content.replace(nestedPricingUnix, '');
}

// 2. Insert it just after the flex container ends and before FAQ
const faqSection = `<div className="mt-12">\r
          <FAQAccordion`;
const faqSectionUnix = faqSection.replace(/\r/g, '');

const newPricingSection = `<section className="bg-[#F4F3EE] py-8">\r
          <DynamicPricingSection category="llp-form-11-filing" />\r
        </section>\r
\r
        <div className="mt-12">\r
          <FAQAccordion`;
const newPricingSectionUnix = newPricingSection.replace(/\r/g, '');

if (content.includes(faqSection)) {
  content = content.replace(faqSection, newPricingSection);
} else if (content.includes(faqSectionUnix)) {
  content = content.replace(faqSectionUnix, newPricingSectionUnix);
}

// 3. Theme replacements
content = content.replace(/hover:border-amber-200/g, 'hover:border-[#C15F3C]');
content = content.replace(/bg-amber-50\b/g, 'bg-[#C15F3C]/5');
content = content.replace(/hover:bg-amber-800/g, 'hover:bg-[#C15F3C]/90');

fs.writeFileSync(path, content);
console.log('Fixed layout and theme for LLP Form 11 page!');
