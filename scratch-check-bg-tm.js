const fs = require('fs');
const path = require('path');

const appDir = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app';
const dirs = fs.readdirSync(appDir).filter(f => fs.statSync(path.join(appDir, f)).isDirectory());

let missed = [];
let fixedCount = 0;

for (const dir of dirs) {
  if (dir.toLowerCase().includes('trademark') || dir.toLowerCase().includes('design') || dir.toLowerCase().includes('copyright') || dir.toLowerCase().includes('patent') || dir.toLowerCase().includes('logo') || dir.toLowerCase().includes('tm')) {
    const pagePath = path.join(appDir, dir, 'page.tsx');
    if (fs.existsSync(pagePath)) {
      let content = fs.readFileSync(pagePath, 'utf-8');
      
      if (!content.includes('min-h-screen bg-[#F4F3EE]')) {
        // Fix it!
        const regex = /return\s*\(\s*<>\s*([\s\S]*?)<\/>\s*\);/m;
        const match = content.match(regex);
        if (match) {
          const replacement = 'return (\n    <main className="min-h-screen bg-[#F4F3EE]">\n      ' + match[1].trim() + '\n    </main>\n  );';
          const newContent = content.replace(regex, replacement);
          fs.writeFileSync(pagePath, newContent);
          fixedCount++;
        } else {
          missed.push(dir);
        }
      }
    }
  }
}
console.log('Fixed', fixedCount, 'pages.');
console.log('Missed/Unmatched pages:', missed);
