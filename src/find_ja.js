import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/end_of_js.txt', 'utf-8');
  console.log('Searching for Ja...');
  
  const searchName = 'function Ja';
  const idx = content.indexOf(searchName);
  if (idx !== -1) {
    console.log(`=== Found ${searchName} at index ${idx} ===`);
    console.log(content.slice(idx, idx + 4000));
  } else {
    // try different declarations like "const Ja=" or "Ja=()"
    const alt1 = 'const Ja';
    const alt2 = 'Ja=(';
    const idx1 = content.indexOf(alt1);
    const idx2 = content.indexOf(alt2);
    console.log('idx1:', idx1, 'idx2:', idx2);
    if (idx1 !== -1) {
      console.log(content.slice(idx1, idx1+2000));
    } else if (idx2 !== -1) {
      console.log(content.slice(idx2, idx2+2000));
    } else {
      console.log('Not found with simple queries, searching case-insensitive...');
      const match = content.match(/function\s+[A-Za-z0-9_]+\s*\(\s*\)\s*\{\s*const\s+[A-Za-z0-9_]+\s*=\s*[A-Za-z0-9_]+\s*\(\s*supabase\s*\)/i);
      console.log('Regex match:', match);
    }
  }
}

main();
