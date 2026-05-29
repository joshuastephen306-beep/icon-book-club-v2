import fs from 'fs';

function main() {
  const content = fs.readFileSync('./src/end_of_js.txt', 'utf-8');
  console.log('Search in end_of_js.txt:');
  
  // Find where testimonials are declared or used
  const testIdx = content.indexOf('avatar:');
  if (testIdx !== -1) {
    console.log('\n=== Testimonial Substring ===');
    console.log(content.slice(Math.max(0, testIdx - 500), Math.min(content.length, testIdx + 1500)));
  }
}

main();
