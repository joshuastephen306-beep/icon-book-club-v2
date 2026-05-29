import fs from 'fs';

async function main() {
  const t = fs.readFileSync('./src/end_of_js.txt', 'utf-8');
  console.log('Total length of end_of_js.txt:', t.length);

  // characters from 35,000 up to the end
  const sub = t.slice(35000, 58000);
  fs.writeFileSync('./src/router_detail_block.txt', sub, 'utf-8');
  console.log('Wrote sub block to ./src/router_detail_block.txt');
}

main().catch(console.error);
