import fs from 'fs';

async function main() {
  const url = 'https://icon-book-club-mhke.vercel.app/assets/index-CKkD9Mid.js';
  const response = await fetch(url);
  const t = await response.text();

  // Find all occurrences of hash or window.location
  const keywords = ['window.location', 'applet', 'Router', 'useEffect', 'onNavigate'];
  keywords.forEach(k => {
    let count = 0;
    let idx = t.indexOf(k);
    console.log(`\n=== Keyword: ${k} ===`);
    while (idx !== -1 && count < 5) {
      console.log(`Match ${count + 1} at position ${idx}:`);
      console.log(t.slice(Math.max(0, idx - 100), Math.min(t.length, idx + 300)));
      idx = t.indexOf(k, idx + 1);
      count++;
    }
  });

  // Let's write the very last 40k characters of the file to a temporary txt file
  // because that's usually where the main App or Root is rendered!
  fs.writeFileSync('./src/end_of_js.txt', t.slice(t.length - 60000), 'utf-8');
  console.log('Wrote last 60k to ./src/end_of_js.txt');
}

main().catch(console.error);
