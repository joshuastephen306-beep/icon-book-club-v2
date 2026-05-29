import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/end_of_js.txt', 'utf-8');
  console.log('Searching file for Ja definition...');

  // Match expressions like "Ja = ...", "Ja=...", "const Ja=" etc.
  const regexes = [
    /var\s+Ja\s*=/i,
    /let\s+Ja\s*=/i,
    /const\s+Ja\s*=/i,
    /\bJa\s*=\s*/i,
    /function\s+Ja\b/i
  ];

  regexes.forEach((r, idx) => {
    const match = content.match(r);
    if (match) {
      console.log(`Regex ${idx} matches:`, match[0], 'at index', match.index);
      console.log(content.slice(Math.max(0, match.index - 200), Math.min(content.length, match.index + 1200)));
    }
  });
}

main();
