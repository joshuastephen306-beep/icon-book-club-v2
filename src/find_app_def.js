import fs from 'fs';

async function main() {
  const t = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');

  // Let's list some snippets near the end of the file.
  // The file has only 2 lines, but line 2 might be very long.
  // Let's search for keywords inside the text like 'useState', 'onNavigate', 'currentHash', 'window.location.hash' or simple hash parsing.
  const keywords = ['hash', 'location', 'window.addEventListener', 'admin', 'passcode', 'gildedicon2026', 'App =', 'export default'];
  keywords.forEach(k => {
    let count = 0;
    let idx = t.indexOf(k);
    console.log(`\n=== Keyword: ${k} ===`);
    while (idx !== -1 && count < 3) {
      console.log(`Match ${count + 1} at position ${idx}:`);
      console.log(t.slice(Math.max(0, idx - 150), Math.min(t.length, idx + 250)));
      idx = t.indexOf(k, idx + 1);
      count++;
    }
  });

  // Let's also look for the word "upcoming" or "past" near the very end of the file
  console.log('\n=== Snippet near the very end ===');
  console.log(t.slice(t.length - 10000));
}

main().catch(console.error);
