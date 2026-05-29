import fs from 'fs';

async function main() {
  const url = 'https://icon-book-club-mhke.vercel.app/assets/index-CKkD9Mid.js';
  const response = await fetch(url);
  const t = await response.text();
  console.log('Successfully fetched JS file. Size:', t.length);

  function extractBalancedObject(startIndex) {
    let braceCount = 1;
    let inString = false;
    let quoteChar = null;
    let i = startIndex;
    while (i > 0 && t[i] !== '{') {
      i--;
    }
    i++;
    let res = '{';
    for (; i < t.length; i++) {
      const c = t[i];
      res += c;
      if (c === '"' || c === "'") {
        if (!inString) {
          inString = true;
          quoteChar = c;
        } else if (quoteChar === c) {
          if (t[i-1] !== '\\') { // not escaped
            inString = false;
          }
        }
      }
      if (!inString) {
        if (c === '{') braceCount++;
        if (c === '}') {
          braceCount--;
          if (braceCount === 0) {
            return res;
          }
        }
      }
    }
    return null;
  }

  let pos = 0;
  const items = [];
  while (true) {
    const idx1 = t.indexOf('id:"up-', pos);
    const idx2 = t.indexOf('id:"past-', pos);
    let idx = -1;
    if (idx1 !== -1 && idx2 !== -1) {
      idx = Math.min(idx1, idx2);
    } else if (idx1 !== -1) {
      idx = idx1;
    } else if (idx2 !== -1) {
      idx = idx2;
    }
    if (idx === -1) break;

    const obj = extractBalancedObject(idx);
    if (obj) {
      items.push(obj);
    }
    pos = idx + 10;
  }

  console.log('Extracted', items.length, 'items.');

  // Let's filter out duplicates and clean them up
  const uniqueItems = [];
  const ids = new Set();
  for (const item of items) {
    // try to get id
    const match = item.match(/id:"([^"]+)"/);
    if (match) {
      const id = match[1];
      if (!ids.has(id)) {
        ids.add(id);
        uniqueItems.push(item);
      }
    }
  }

  console.log('Unique items:', uniqueItems.length);

  // Write them directly to /src/originalBackupEvents.ts
  const fileContent = `// Hardcoded original books and spotlit events extracted from previous deployment version

export interface OriginalEvent {
  id: string;
  title: string;
  authorName: string;
  authorBio: string;
  authorSocials?: {
    twitter?: string;
    website?: string;
    instagram?: string;
  };
  bookCoverColor: string;
  bookGenre: string;
  bookSummary: string;
  description: string;
  dateTime: string;
  durationMinutes: number;
  expectedAudience: string;
  zoomLink: string;
  googleMeetLink: string;
  status: 'upcoming' | 'past';
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  recapSummary?: string;
  audienceSize?: number;
  bookPurchaseUrl?: string;
}

export const ORIGINAL_EVENTS: OriginalEvent[] = [
  ${uniqueItems.join(',\n  ')}
];
`;

  fs.writeFileSync('./src/originalBackupEvents.ts', fileContent, 'utf-8');
  console.log('Successfully wrote ./src/originalBackupEvents.ts!');
}

main().catch(console.error);
