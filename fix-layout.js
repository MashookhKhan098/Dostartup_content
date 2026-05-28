const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\business-tax-filing\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove the nested Pricing Section
const nestedPricing = `            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">\n               <DynamicPricingSection category="business-tax-filing" />\n            </div>`;
const nestedPricing2 = `            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">\r\n               <DynamicPricingSection category="business-tax-filing" />\r\n            </div>`;

if (content.includes(nestedPricing)) {
  content = content.replace(nestedPricing, '');
} else if (content.includes(nestedPricing2)) {
  content = content.replace(nestedPricing2, '');
} else {
  // Regex fallback
  const regex = /<div className="bg-white p-1 rounded-\[2\.5rem\] border border-gray-100 shadow-sm overflow-hidden">\s*<DynamicPricingSection category="business-tax-filing" \/>\s*<\/div>/;
  content = content.replace(regex, '');
}

// 2. Adjust the bottom structure
const oldBottom = `        <div className="mt-12">\n          <FAQAccordion category="business-tax-return-filing" title="FAQs on Business Tax Filing" />\n        </div>\n\n        <div className="mt-4 pb-16">\n          <PopularSearches />\n        </div>\n      </main>\n\n      <Footer />\n    </div>`;
const oldBottom2 = oldBottom.replace(/\n/g, '\r\n');

const newBottom = `      </main>\n\n      <div className="bg-[#F4F3EE] py-8">\n        <DynamicPricingSection category="business-tax-filing" />\n      </div>\n      <FAQAccordion category="business-tax-return-filing" title="FAQs on Business Tax Filing" />\n      <PopularSearches />\n      <Footer />\n    </div>`;

if (content.includes(oldBottom)) {
  content = content.replace(oldBottom, newBottom);
} else if (content.includes(oldBottom2)) {
  content = content.replace(oldBottom2, newBottom.replace(/\n/g, '\r\n'));
} else {
  // Regex fallback
  const bottomRegex = /<div className="mt-12">\s*<FAQAccordion category="business-tax-return-filing" title="FAQs on Business Tax Filing" \/>\s*<\/div>\s*<div className="mt-4 pb-16">\s*<PopularSearches \/>\s*<\/div>\s*<\/main>\s*<Footer \/>\s*<\/div>/;
  content = content.replace(bottomRegex, newBottom);
}

fs.writeFileSync(path, content);
console.log('Fixed pricing layout in business-tax-filing!');
