import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/end_of_js.txt', 'utf-8');
  console.log('Searching for arrays...');
  
  // Find where faqs or testimonials might be declared
  const matches = [];
  const regex = /avatar:\s*"[^"]+"/g;
  let attempt;
  while ((attempt = regex.exec(content)) !== null) {
    matches.push(attempt);
  }
  console.log('Avatar matches:', matches.length);
  matches.forEach((m, idx) => {
    console.log(`Match ${idx}:`, content.slice(m.index - 200, m.index + 800));
  });
}

main();
