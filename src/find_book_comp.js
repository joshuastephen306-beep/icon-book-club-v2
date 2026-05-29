import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Saved block:');
  fs.writeFileSync('./src/book_comp_fully.txt', content.slice(5000, 8500), 'utf-8');
  console.log('Done writing book_comp_fully.txt');
}

main();
