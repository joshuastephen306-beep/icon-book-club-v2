import fs from 'fs';

function findOccurrences(target) {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  const idx = content.indexOf(target);
  if (idx !== -1) {
    console.log(`\n=== MATCH FOR ${target} (Character ${idx}) ===`);
    console.log(content.slice(Math.max(0, idx - 1500), Math.min(content.length, idx + 2500)));
  } else {
    console.log(`\nMatch for ${target} not found`);
  }
}

findOccurrences('id:"contact-view"');
findOccurrences('id:"apply-view"');
