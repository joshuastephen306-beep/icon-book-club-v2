import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Searching for Home Jx component...');
  
  const searchStr = 'Jx=({onNavigate:';
  const idx = content.indexOf(searchStr);
  if (idx !== -1) {
    console.log(`=== Found Jx at index ${idx} ===`);
    fs.writeFileSync('./src/home_comp_fully.txt', content.slice(idx, idx + 21500), 'utf-8');
    console.log('Dumping 21,500 characters of Home component to home_comp_fully.txt');
  } else {
    console.log('Jx not found');
  }
}

main();
