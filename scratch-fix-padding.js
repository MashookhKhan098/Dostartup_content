const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app\\components\\Registration';
const files = fs.readdirSync(dir);

let updatedCount = 0;
for (const file of files) {
  if (
    file.toLowerCase().includes('trademark') || 
    file.toLowerCase().includes('design') || 
    file.toLowerCase().includes('logo') || 
    file.toLowerCase().includes('tm') ||
    file.toLowerCase().includes('copyright') ||
    file.toLowerCase().includes('patent')
  ) {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf-8');
    
    // Find pt- something in the <section...
    // To be safe, let's just replace pt-32, pt-24, pt-28, pt-20, pt-16 with pt-8 ONLY in the top-level section if it exists.
    
    // Check if it has a large padding
    const hasLargePadding = content.match(/(pt-32|pt-28|pt-24|pt-20|pt-16)/);
    if (hasLargePadding) {
      // Find the first <section className="..."> and replace the padding in there
      const sectionRegex = /(<section[^>]*className=["'][^"']*)(pt-(?:32|28|24|20|16))([^"']*["'])/;
      const match = content.match(sectionRegex);
      if (match) {
        const newContent = content.replace(sectionRegex, '$1pt-8$3');
        fs.writeFileSync(fullPath, newContent);
        console.log('Updated:', file, 'replaced', match[2], 'with pt-8');
        updatedCount++;
      }
    }
  }
}
console.log('Total files updated:', updatedCount);
