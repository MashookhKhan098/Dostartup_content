const fs = require('fs');
const path = require('path');

const appDir = 'c:/Users/yaswa/OneDrive/dostartup/dostartup_Cms/app';

const replacements = [
  { search: /\/images\/india-logo\.jpg/g, replace: '/logo2.png' },
  { search: /\/images\/company-compliance\.jpg/g, replace: '/images/dostartup-compliance.png' },
  { search: /\/images\/compilance\.jpg/g, replace: '/images/dostartup-mca-hero.png' },
  { search: /\/images\/simplying-comiplance\.jpg/g, replace: '/images/dostartup-mca-hero.png' }
];

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(appDir, (filePath) => {
  if (filePath.endsWith('.tsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    replacements.forEach(r => {
      content = content.replace(r.search, r.replace);
    });
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${filePath}`);
    }
  }
});
