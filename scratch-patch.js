const fs = require('fs');
const path = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\virtual-office\\page.tsx';
let content = fs.readFileSync(path, 'utf8');

const correctBlock = ` />
 
 <div className="relative">
 <select
 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C15F3C] focus:border-transparent outline-none appearance-none bg-[#F9F8F6]"
 >
 <option>Virtual Office Location</option>
 <option>Delhi</option>
 <option>Mumbai</option>
 <option>Bangalore</option>
 <option>Hyderabad</option>
 <option>Chennai</option>
 <option>Kolkata</option>
 </select>
 </div>

 <button
 type="submit"
 className="w-full bg-[#C15F3C] text-white py-4 rounded-lg font-semibold hover:bg-[#A94E30] transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-95"
 >
 Buy Virtual Office + GSTIN
 <span className="bg-[#F4F3EE] text-[#C15F3C] rounded-full w-6 h-6 flex items-center justify-center text-sm">→</span>
 </button>

 <p className="text-xs text-gray-500 text-center">
 By submitting this form, you agree to our{' '}
 <a href="#" className="text-[#C15F3C] hover:underline">Privacy Policy</a>
 {' '}and{' '}
 <a href="#" className="text-[#C15F3C] hover:underline">Terms of Service</a>
 </p>
 </form>
 </div>

 {/* Right Side - Benefits */}
 <div className="bg-white rounded-2xl p-8 space-y-6 shadow-lg border border-gray-100">
 <div className="flex items-start gap-4 group">
 <div className="bg-[#FDF1EC] rounded-2xl p-3 mt-1 shadow-sm border border-[#C15F3C]/10 group-hover:bg-[#C15F3C]/10 transition-colors duration-300">
 <CheckCircle2 className="w-6 h-6 text-[#C15F3C]" />`;

const regex = /\/>\s*<div className="flex items-start gap-4 group">\s*<div className="bg-\[#FDF1EC\] rounded-2xl p-3 mt-1 shadow-sm border border-\[#C15F3C\]\/10 group-hover:bg-\\[#C15F3C\\]\/10 transition-colors duration-300">\s*<CheckCircle2 className="w-6 h-6 text-\\[#C15F3C\\]" \/>/m;

const regex2 = /\/>\s*<div className="flex items-start gap-4 group">\s*<div className="bg-\[#FDF1EC\] rounded-2xl p-3 mt-1 shadow-sm border border-\[#C15F3C\]\/10 group-hover:bg-\[#C15F3C\]\/10 transition-colors duration-300">\s*<CheckCircle2 className="w-6 h-6 text-\[#C15F3C\]" \/>/m;

if (content.match(regex2)) {
    content = content.replace(regex2, correctBlock);
    fs.writeFileSync(path, content);
    console.log('Fixed successfully using regex2');
} else if (content.match(regex)) {
    content = content.replace(regex, correctBlock);
    fs.writeFileSync(path, content);
    console.log('Fixed successfully using regex');
} else {
    console.log("Could not find match. Doing a manual string replace.");
    // Manual find
    const badStr = ' />\n <div className="flex items-start gap-4 group">\n <div className="bg-[#FDF1EC] rounded-2xl p-3 mt-1 shadow-sm border border-[#C15F3C]/10 group-hover:bg-[#C15F3C]/10 transition-colors duration-300">\n <CheckCircle2 className="w-6 h-6 text-[#C15F3C]" />';
    if (content.includes(badStr)) {
        content = content.replace(badStr, correctBlock);
        fs.writeFileSync(path, content);
        console.log("Fixed successfully with raw string");
    } else {
        const badStr2 = ' />\r\n <div className="flex items-start gap-4 group">\r\n <div className="bg-[#FDF1EC] rounded-2xl p-3 mt-1 shadow-sm border border-[#C15F3C]/10 group-hover:bg-[#C15F3C]/10 transition-colors duration-300">\r\n <CheckCircle2 className="w-6 h-6 text-[#C15F3C]" />';
        if (content.includes(badStr2)) {
             content = content.replace(badStr2, correctBlock);
             fs.writeFileSync(path, content);
             console.log("Fixed successfully with windows newline raw string");
        } else {
             console.log("Still failed.");
        }
    }
}
