import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Finding all occurrences of "Ja" word boundaries style:');
  
  // Find "Ja("
  let pos = content.indexOf('Ja(');
  while (pos !== -1) {
    console.log(`Found "Ja(" at ${pos}:`);
    console.log(content.slice(Math.max(0, pos - 100), Math.min(content.length, pos + 100)));
    pos = content.indexOf('Ja(', pos + 1);
  }
}

main();
