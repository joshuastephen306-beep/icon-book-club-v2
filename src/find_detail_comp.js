import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Searching for Detail page component... (often starts with ap= or ep= or detailed views)');
  
  // Let's search for some keywords like keyTakeaways, readerQuotes or similar
  const searchStr = 'keyTakeaways';
  const idx = content.indexOf(searchStr);
  if (idx !== -1) {
    console.log(`=== Found keyTakeaways at index ${idx} ===`);
    fs.writeFileSync('./src/detail_comp_fully.txt', content.slice(Math.max(0, idx - 1000), Math.min(content.length, idx + 12000)), 'utf-8');
    console.log('Saved 13,000 characters of detail components around keyTakeaways to detail_comp_fully.txt');
  } else {
    console.log('keyTakeaways not found. Let us try recapSummary or other fields');
    const searchStr2 = 'recapSummary';
    const idx2 = content.indexOf(searchStr2);
    if (idx2 !== -1) {
      console.log(`=== Found recapSummary at index ${idx2} ===`);
      fs.writeFileSync('./src/detail_comp_fully.txt', content.slice(Math.max(0, idx2 - 1000), Math.min(content.length, idx2 + 12000)), 'utf-8');
    }
  }
}

main();
