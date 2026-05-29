import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/extracted_jsx_pages.txt', 'utf-8');
  console.log('Searching for Wx (Upcoming Showcase) and $x (Archive)...');
  
  const wxIdx = content.indexOf('Wx=({onNavigate:');
  const sxIdx = content.indexOf('$x=({onNavigate:');
  
  if (wxIdx !== -1) {
    console.log(`=== Found Wx at index ${wxIdx} ===`);
    fs.writeFileSync('./src/wx_comp_fully.txt', content.slice(wxIdx, wxIdx + 7000), 'utf-8');
    console.log('Saved Wx to wx_comp_fully.txt');
  }
  if (sxIdx !== -1) {
    console.log(`=== Found $x at index ${sxIdx} ===`);
    fs.writeFileSync('./src/sx_comp_fully.txt', content.slice(sxIdx, sxIdx + 11000), 'utf-8');
    console.log('Saved $x to sx_comp_fully.txt');
  }
}

main();
