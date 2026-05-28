const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\itr-4-return-filing\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove hardcoded text-[#C15F3C] from the icons in WHY_FEATURES
const oldWhyFeatures = `const WHY_FEATURES = [
  { icon: <Percent size={20} className="text-[#C15F3C]" />, title: "Auto Presumptive Calculation", desc: "AI reads your turnover from AIS/26AS and applies correct 44AD/44ADA/44AE rate instantly." },
  { icon: <Brain size={20} className="text-[#C15F3C]" />, title: "Digital vs Cash Split", desc: "Automatically splits receipts into digital (6%) and cash (8%) for Section 44AD to minimize tax." },
  { icon: <Search size={20} className="text-[#C15F3C]" />, title: "Deduction Maximizer", desc: "Finds every 80C, 80D, NPS, HRA deduction available under presumptive scheme." },
  { icon: <Shield size={20} className="text-[#C15F3C]" />, title: "Bank-Grade Security", desc: "256-bit SSL + SOC2 certified. Your turnover and income data is encrypted and never sold." },
];`;

const newWhyFeatures = `const WHY_FEATURES = [
  { icon: <Percent size={20} />, title: "Auto Presumptive Calculation", desc: "AI reads your turnover from AIS/26AS and applies correct 44AD/44ADA/44AE rate instantly." },
  { icon: <Brain size={20} />, title: "Digital vs Cash Split", desc: "Automatically splits receipts into digital (6%) and cash (8%) for Section 44AD to minimize tax." },
  { icon: <Search size={20} />, title: "Deduction Maximizer", desc: "Finds every 80C, 80D, NPS, HRA deduction available under presumptive scheme." },
  { icon: <Shield size={20} />, title: "Bank-Grade Security", desc: "256-bit SSL + SOC2 certified. Your turnover and income data is encrypted and never sold." },
];`;

// Also match CRLF versions
const oldWhyFeaturesCRLF = oldWhyFeatures.replace(/\n/g, '\r\n');
const newWhyFeaturesCRLF = newWhyFeatures.replace(/\n/g, '\r\n');

if (content.includes(oldWhyFeatures)) {
  content = content.replace(oldWhyFeatures, newWhyFeatures);
} else if (content.includes(oldWhyFeaturesCRLF)) {
  content = content.replace(oldWhyFeaturesCRLF, newWhyFeaturesCRLF);
} else {
  // Regex fallback for whitespace variations
  content = content.replace(/<Percent size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Percent size={20} />');
  content = content.replace(/<Brain size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Brain size={20} />');
  content = content.replace(/<Search size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Search size={20} />');
  content = content.replace(/<Shield size=\{20\} className="text-\[#C15F3C\]" \/>/g, '<Shield size={20} />');
}

// 2. Add text-[#C15F3C] to the parent container so group-hover:text-white works perfectly!
const oldParent = `className="w-14 h-14 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#C15F3C] group-hover:text-white transition-all"`;
const newParent = `className="w-14 h-14 bg-[#C15F3C]/5 text-[#C15F3C] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#C15F3C] group-hover:text-white transition-all"`;

content = content.replace(oldParent, newParent);

fs.writeFileSync(path, content);
console.log('Fixed icon hover effect!');
