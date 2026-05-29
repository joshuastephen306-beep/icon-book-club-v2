import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/other_pages_block.txt', 'utf-8');
  
  // Find contact view start
  const contactIdx = content.indexOf('id:"contact-view"');
  if (contactIdx !== -1) {
    console.log('--- CONTACT VIEW JSX SUBSTRING ---');
    console.log(content.slice(contactIdx - 1000, contactIdx + 3000));
  } else {
    console.log('contact-view id not found');
  }

  // Find apply view start
  const applyIdx = content.indexOf('id:"apply-view"');
  if (applyIdx !== -1) {
    console.log('--- APPLY VIEW JSX SUBSTRING ---');
    console.log(content.slice(applyIdx - 1000, applyIdx + 3000));
  } else {
    console.log('apply-view id not found');
  }
}

main();
