import fs from 'fs';

async function main() {
  const url = 'https://icon-book-club-mhke.vercel.app/assets/index-CKkD9Mid.js';
  const response = await fetch(url);
  const t = await response.text();

  // Find where the events array ends
  // The last event has id "past-20" or slug "secrets-of-hollow-creek-gold"
  const marker = 'secrets-of-hollow-creek-gold';
  const idx = t.indexOf(marker);
  if (idx === -1) {
    console.log('Could not find marker.');
    return;
  }

  console.log('Marker found at position:', idx);
  // Let's print the next 20,000 characters from the marker to inspect the component rendering code!
  const block = t.slice(idx + marker.length, idx + 40000);
  fs.writeFileSync('./src/extracted_jsx_block.txt', block, 'utf-8');
  console.log('Wrote JSX block to ./src/extracted_jsx_block.txt');
}

main().catch(console.error);
