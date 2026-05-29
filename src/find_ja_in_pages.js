import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Searching in pages file...');
  
  // Let's do a regex search for Ja definition
  const match = content.match(/const\s+Ja\s*=/i) || content.match(/function\s+Ja/i);
  if (match) {
    console.log('Found Ja match:', match[0], 'at index', match.index);
    console.log(content.slice(match.index - 500, match.index + 1500));
  } else {
    console.log('No direct definition found for Ja. Let us check import statements.');
    const imports = [];
    const lines = content.split('\n');
    lines.forEach(l => {
      if (l.includes('import') && l.includes('Ja')) {
        imports.push(l);
      }
    });
    console.log('Imports containing Ja:', imports);
  }
}

main();
