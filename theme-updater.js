import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

function replaceColors(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  content = content.replace(/#0a0c10/gi, 'var(--bg)');
  content = content.replace(/#0d0f16/gi, 'var(--bg-alt)');
  content = content.replace(/#12151c/gi, 'var(--surface)');
  content = content.replace(/#1a1e28/gi, 'var(--card)');
  content = content.replace(/#252a38/gi, 'var(--border)');
  content = content.replace(/#222736/gi, 'var(--hover)');
  content = content.replace(/#f0f2f8/gi, 'var(--text-primary)');
  content = content.replace(/#9aa0b4/gi, 'var(--text-secondary)');
  content = content.replace(/#5a6080/gi, 'var(--text-muted)');
  content = content.replace(/rgba\(10,\s*12,\s*16,(.+?)\)/gi, 'rgba(var(--bg-rgb),$1)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.0[3-6]\)/gi, 'var(--overlay-light)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.1[0-2]\)/gi, 'var(--overlay-light-border)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.15\)/gi, 'var(--overlay-medium)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.2\)/gi, 'var(--overlay-strong)');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated', filePath);
  }
}

walkDir('./src', (filePath) => {
  // Don't replace in index.css automatically since we will rewrite it manually
  if ((filePath.endsWith('.jsx') || filePath.endsWith('.css') || filePath.endsWith('.js')) && !filePath.includes('index.css')) {
    replaceColors(filePath);
  }
});
