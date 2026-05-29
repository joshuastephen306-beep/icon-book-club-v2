import fs from 'fs';

async function main() {
  const t = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');

  // Let's search for keywords related to event detail page, routing matching, or admin pages.
  const keywords = ['detail', 'slug', 'admin', 'contact', 'apply', 'switch', 'currentHash', 'recap-view', 'eventDetails'];
  keywords.forEach(k => {
    let count = 0;
    let idx = t.indexOf(k);
    console.log(`\n=== Keyword: ${k} (Found ${(t.split(k).length - 1)} times) ===`);
    while (idx !== -1 && count < 3) {
      console.log(`Match ${count + 1} at position ${idx}:`);
      console.log(t.slice(Math.max(0, idx - 150), Math.min(t.length, idx + 250)));
      idx = t.indexOf(k, idx + 1);
      count++;
    }
  });
}

main().catch(console.error);
