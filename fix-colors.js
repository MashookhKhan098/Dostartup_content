const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\virtual-office\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/text-blue-600/g, 'text-[#C15F3C]');
content = content.replace(/focus:ring-blue-500/g, 'focus:ring-[#C15F3C]');
content = content.replace(/bg-blue-50/g, 'bg-[#FDF1EC]');

const oldBtnStr1 = ` <button
 type="submit"
 className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
 >
 Buy Virtual Office + GSTIN
 <span className="bg-[#F4F3EE] text-black rounded-full w-6 h-6 flex items-center justify-center text-sm">→</span>
 </button>`;

const newBtnStr1 = ` <button
 type="submit"
 className="w-full bg-[#C15F3C] text-white py-4 rounded-lg font-semibold hover:bg-[#A94E30] transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-95"
 >
 Buy Virtual Office + GSTIN
 <span className="bg-[#F4F3EE] text-[#C15F3C] rounded-full w-6 h-6 flex items-center justify-center text-sm">→</span>
 </button>`;

const oldBtnStr2 = oldBtnStr1.replace(/\n/g, '\r\n');
const newBtnStr2 = newBtnStr1.replace(/\n/g, '\r\n');

if (content.includes(oldBtnStr1)) {
  content = content.replace(oldBtnStr1, newBtnStr1);
} else if (content.includes(oldBtnStr2)) {
  content = content.replace(oldBtnStr2, newBtnStr2);
}

fs.writeFileSync(path, content);
console.log('Update Complete!');
