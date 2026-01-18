const fs = require('fs');
const path = require('path');

function convertFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Convert imports
  content = content.replace(/import\s+(\{[^}]+\})\s+from\s+['"]([^'"]+)['"]/g, 
    'const $1 = require(\'$2\')');
  content = content.replace(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/g, 
    'const $1 = require(\'$2\')');
  
  // Convert exports
  content = content.replace(/export\s+default\s+/g, 'module.exports = ');
  content = content.replace(/export\s+\{([^}]+)\}/g, 'module.exports = {$1}');
  content = content.replace(/export\s+const\s+(\w+)/g, 'const $1');
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`✅ Converted: ${filePath}`);
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !filePath.includes('node_modules')) {
      walkDir(filePath);
    } else if (file.endsWith('.js')) {
      convertFile(filePath);
    }
  });
}

// Start conversion
walkDir('./src');
console.log('🎉 Conversion complete!');