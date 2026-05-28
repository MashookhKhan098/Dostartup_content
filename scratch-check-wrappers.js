const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration';
const files = fs.readdirSync(dir);

for (const file of files) {
  if (file.toLowerCase().includes('trademark') || file.toLowerCase().includes('design') || file.toLowerCase().includes('copyright') || file.toLowerCase().includes('patent') || file.toLowerCase().includes('logo') || file.toLowerCase().includes('tm')) {
    const fullPath = path.join(dir, file);
    if (!fs.statSync(fullPath).isFile()) continue;
    
    let content = fs.readFileSync(fullPath, 'utf-8');
    
    // Find the first <div or <section with bg-[#F4F3EE]
    const divMatch = content.match(/<div[^>]*className=["'][^"']*bg-\[#F4F3EE\][^"']*["'][^>]*>/);
    if (divMatch) {
       console.log(file, '->', divMatch[0].substring(0, 100));
    } else {
       const secMatch = content.match(/<section[^>]*className=["'][^"']*bg-\[#F4F3EE\][^"']*["'][^>]*>/);
       if (secMatch) {
         console.log(file, '->', secMatch[0].substring(0, 100));
       } else {
         console.log(file, '-> NO MATCH');
       }
    }
  }
}
