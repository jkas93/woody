const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Wait until network is idle to ensure React has mounted and rendered everything
  await page.goto('http://127.0.0.1:3001', { waitUntil: 'networkidle0' });
  
  // Get the inner HTML of the body
  const html = await page.evaluate(() => document.body.innerHTML);
  
  fs.writeFileSync('rendered_html.txt', html);
  console.log('HTML saved successfully.');
  
  await browser.close();
})();
