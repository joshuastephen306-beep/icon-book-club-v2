import fs from 'fs';

async function main() {
  const url = 'https://icon-book-club-mhke.vercel.app/assets/index-CKkD9Mid.js';
  const response = await fetch(url);
  const t = await response.text();

  // Let's start from the footer component 'site-footer' which is near position 253000
  const marker = 'site-footer';
  const idx = t.indexOf(marker);
  if (idx === -1) {
    console.log('Could not find marker.');
    return;
  }

  console.log('Marker found at position:', idx);
  // We want to write the block starting at idx to ./src/extracted_jsx_pages.txt
  const block = t.slice(idx, idx + 120000);
  fs.writeFileSync('./src/extracted_jsx_pages.txt', block, 'utf-8');
  console.log('Wrote JSX pages block to ./src/extracted_jsx_pages.txt');
}

main().catch(console.error);
