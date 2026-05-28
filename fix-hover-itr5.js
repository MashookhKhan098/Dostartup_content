const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\itr-5-return-filing\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove hardcoded text-[#C15F3C] from the icons in WHY_FEATURES
const oldWhyFeatures = `const WHY_FEATURES = [
  { icon: <Building2 size={20} className="text-[#C15F3C]" />, title: "Partner Salary Optimizer", desc: "Automatically computes maximum allowable partner salary under Section 40(b) to minimize firm's taxable income." },
  { icon: <Brain size={20} className="text-[#C15F3C]" />, title: "Tally/Zoho Integration", desc: "Directly import your P&L and Balance Sheet from Tally, Zoho, or QuickBooks. AI maps schedules automatically." },
  { icon: <Shield size={20} className="text-[#C15F3C]" />, title: "Tax Audit Handled", desc: "For firms > ₹1Cr turnover, our expert CAs handle Form 3CA/3CB/3CD audit and filing end-to-end." },
  { icon: <ShieldCheck size={20} className="text-[#C15F3C]" />, title: "Notice Protection", desc: "180+ validation rules check for partner transactions, related party receipts, and high-value cash items." },
];`;

const newWhyFeatures = `const WHY_FEATURES = [
  { icon: <Building2 size={20} />, title: "Partner Salary Optimizer", desc: "Automatically computes maximum allowable partner salary under Section 40(b) to minimize firm's taxable income." },
  { icon: <Brain size={20} />, title: "Tally/Zoho Integration", desc: "Directly import your P&L and Balance Sheet from Tally, Zoho, or QuickBooks. AI maps schedules automatically." },
  { icon: <Shield size={20} />, title: "Tax Audit Handled", desc: "For firms > ₹1Cr turnover, our expert CAs handle Form 3CA/3CB/3CD audit and filing end-to-end." },
  { icon: <ShieldCheck size={20} />, title: "Notice Protection", desc: "180+ validation rules check for partner transactions, related party receipts, and high-value cash items." },
];`;

const oldWhyFeaturesCRLF = oldWhyFeatures.replace(/\n/g, '\r\n');
const newWhyFeaturesCRLF = newWhyFeatures.replace(/\n/g, '\r\n');

if (content.includes(oldWhyFeatures)) {
  content = content.replace(oldWhyFeatures, newWhyFeatures);
} else if (content.includes(oldWhyFeaturesCRLF)) {
  content = content.replace(oldWhyFeaturesCRLF, newWhyFeaturesCRLF);
} else {
  // Regex fallback for whitespace variations
  content = content.replace(/<Building2 size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Building2 size={20} />');
  content = content.replace(/<Brain size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Brain size={20} />');
  content = content.replace(/<Shield size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Shield size={20} />');
  content = content.replace(/<ShieldCheck size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<ShieldCheck size={20} />');
}

// 2. Add text-[#C15F3C] to the parent container
const oldParent = `className="w-14 h-14 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#C15F3C] group-hover:text-white transition-all"`;
const newParent = `className="w-14 h-14 bg-[#C15F3C]/5 text-[#C15F3C] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#C15F3C] group-hover:text-white transition-all"`;

content = content.replace(oldParent, newParent);

fs.writeFileSync(path, content);
console.log('Fixed icon hover effect for itr-5!');
