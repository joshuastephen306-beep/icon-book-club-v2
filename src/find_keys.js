async function main() {
  const url = 'https://icon-book-club-mhke.vercel.app/assets/index-CKkD9Mid.js';
  const response = await fetch(url);
  const t = await response.text();
  console.log('Successfully fetched JS file. Size:', t.length);

  // We want to find references to tabs, routing, or conditional views in the code.
  // Let's print out text around common keywords like 'past', 'detail', 'slug', 'search', 'admin' to see how views are toggled.
  const keywords = ['"past"', '"upcoming"', 'activeTab', 'selectedEvent', 'detail', 'recapSummary', 'search'];
  keywords.forEach(k => {
    let idx = t.indexOf(k);
    console.log(`\n=== Keyword: ${k} (Found ${ (t.split(k).length - 1) } times) ===`);
    let count = 0;
    while (idx !== -1 && count < 3) {
      console.log(`Match ${count+1} (at ${idx}):`);
      console.log(t.slice(Math.max(0, idx - 150), Math.min(t.length, idx + 250)));
      idx = t.indexOf(k, idx + 1);
      count++;
    }
  });
}

main().catch(console.error);
