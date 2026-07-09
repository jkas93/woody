const fs = require('fs');
const https = require('https');
const path = require('path');

const SITE_URL = 'https://keikofujimori.online';

async function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else if (response.statusCode === 301 || response.statusCode === 302) {
        downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      } else {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  if (!fs.existsSync('assets')) {
    fs.mkdirSync('assets');
  }

  console.log('Downloading index.html...');
  let indexHtml = await fetchText(SITE_URL + '/');

  console.log('Downloading index JS and CSS...');
  const jsName = 'index-DysszKc6.js';
  const cssName = 'index-CI3TghAe.css';
  let jsContent = await fetchText(`${SITE_URL}/assets/${jsName}`);
  let cssContent = await fetchText(`${SITE_URL}/assets/${cssName}`);

  // We need to extract all image URLs.
  // 1. Lovable R2 buckets
  const r2Regex = /https:\/\/pub-[a-zA-Z0-9.-]+\.r2\.dev\/[a-zA-Z0-9./-]+/g;
  // 2. Relative assets
  const assetsRegex = /\/assets\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|svg|webp|gif)/g;

  const allUrls = new Set();
  
  [indexHtml, jsContent, cssContent].forEach(content => {
    let match;
    while ((match = r2Regex.exec(content)) !== null) {
      allUrls.add(match[0]);
    }
    while ((match = assetsRegex.exec(content)) !== null) {
      allUrls.add(SITE_URL + match[0]);
    }
  });

  console.log(`Found ${allUrls.size} assets to download.`);
  
  for (const url of allUrls) {
    let filename = url.split('/').pop();
    // Some urls might have query strings
    filename = filename.split('?')[0];
    
    console.log(`Downloading ${filename}...`);
    try {
      await downloadFile(url, path.join('assets', filename));
      
      // Replace in contents
      const localPath = `./assets/${filename}`;
      // Escape URL for regex replacement
      const escapedUrl = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Replace absolute R2 URL
      jsContent = jsContent.replace(new RegExp(escapedUrl, 'g'), localPath);
      cssContent = cssContent.replace(new RegExp(escapedUrl, 'g'), localPath);
      indexHtml = indexHtml.replace(new RegExp(escapedUrl, 'g'), localPath);

      // Also replace relative /assets/... URL
      const relativePath = url.replace(SITE_URL, '');
      const escapedRelative = relativePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      jsContent = jsContent.replace(new RegExp(escapedRelative, 'g'), localPath);
      cssContent = cssContent.replace(new RegExp(escapedRelative, 'g'), localPath);
      indexHtml = indexHtml.replace(new RegExp(escapedRelative, 'g'), localPath);

    } catch (e) {
      console.error(`Error downloading ${url}:`, e.message);
    }
  }

  // Also replace the main js and css paths in html
  indexHtml = indexHtml.replace(/\/assets\/index-DysszKc6\.js/g, './assets/index-DysszKc6.js');
  indexHtml = indexHtml.replace(/\/assets\/index-CI3TghAe\.css/g, './assets/index-CI3TghAe.css');

  // Fix crossorigin in HTML for local files
  indexHtml = indexHtml.replace(/crossorigin/g, '');
  
  fs.writeFileSync('index.html', indexHtml);
  fs.writeFileSync(`assets/${jsName}`, jsContent);
  fs.writeFileSync(`assets/${cssName}`, cssContent);
  
  console.log('Site successfully cloned!');
}

run().catch(console.error);
