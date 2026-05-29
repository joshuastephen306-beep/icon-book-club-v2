import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Total character length of extracted_jsx_pages.txt:', content.length);
  const sliced = content.slice(62000, 121000);
  fs.writeFileSync('./src/other_pages_block.txt', sliced, 'utf-8');
  console.log('Saved to other_pages_block.txt');
}

main();
