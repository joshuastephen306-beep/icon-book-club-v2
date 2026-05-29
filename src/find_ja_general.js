import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/end_of_js.txt', 'utf-8');
  console.log('Searching for addSubscriber or addApplicant...');
  
  const searchStr = 'addSubscriber';
  const idx = content.indexOf(searchStr);
  if (idx !== -1) {
    console.log(`=== Found ${searchStr} at index ${idx} ===`);
    console.log(content.slice(Math.max(0, idx - 1000), Math.min(content.length, idx + 1000)));
  } else {
    console.log('addSubscriber not found');
  }
}

main();
