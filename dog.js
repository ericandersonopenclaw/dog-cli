#!/usr/bin/env node

// dog - Dog facts
// Usage: dog

const https = require('https');

function fetchDogFact() {
  return new Promise((resolve, reject) => {
    https.get('https://dogapi.dog/api/v2/facts?number=1', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { 
          const json = JSON.parse(data);
          resolve(json.data?.[0]?.attributes?.body || 'No fact found');
        } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function main() {
  try {
    const fact = await fetchDogFact();
    console.log('\n🐕 Dog Fact\n');
    console.log(`  ${fact}\n`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

main();