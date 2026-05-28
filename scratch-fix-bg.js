const fs = require('fs');
const path = require('path');

const appDir = 'c:\\Users\\Mahesh\\CodeBase\\Internship\\dostartup_Cms\\app';
const dirs = fs.readdirSync(appDir).filter(f => fs.statSync(path.join(appDir, f)).isDirectory());

let updatedCount = 0;
for (const dir of dirs) {
  const pagePath = path.join(appDir, dir, 'page.tsx');
  if (fs.existsSync(pagePath)) {
    let content = fs.readFileSync(pagePath, 'utf-8');
    
    // Check if it's a page we should modify (has <> and <Navbar /> and </>)
    if (content.includes('return (') && content.includes('<Navbar />') && content.includes('</>')) {
      // Find the first <> after return (
      // and the last </> before )
      
      const regex = /return\s*\(\s*<>\s*([\s\S]*?)<\/>\s*\);/m;
      const match = content.match(regex);
      if (match && !content.includes('min-h-screen bg-[#F4F3EE]')) {
        const replacement = 'return (\n    <main className="min-h-screen bg-[#F4F3EE]">\n      ' + match[1].trim() + '\n    </main>\n  );';
        const newContent = content.replace(regex, replacement);
        fs.writeFileSync(pagePath, newContent);
        console.log('Updated:', pagePath);
        updatedCount++;
      }
    }
  }
}
console.log('Total files updated:', updatedCount);
