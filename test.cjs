const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
const cases = [
 ['https://example.org/help','None'],
 ['http://example.org','HTTP'],
 ['https://192.0.2.8','IP'],
 ['https://tiny.cc/demo','Short'],
 ['https://maybannk.test','Name'],
 ['https://g0v.my.test','Name'],
 ['http://192.0.2.8','HTTP, IP'],
 ['https://[2001:db8::1]/','IP'],
 ['  HTTPS://TINY.CC./x  ','Short'],
 ['https://example.org/tiny.cc','None'],
 ['https://tiny.cc@demo.test','User'],
 ['https://gov.my.demo.test','Name'],
 ['https://maybnak.test','Name'],
 ['https://bücher.test','IDN'],
 ['','Invalid'],
 ['javascript:void(0)','Invalid'],
 ['https://bad host.test','Invalid'],
 ['https://climb.test','Name'],
 ['https://mxybznk.test','None'],
 ['https://notiny.cc.test','None'],
 ['https://example.org/'+'a'.repeat(2028),'None'],
 ['https://example.org/'+'a'.repeat(2029),'Invalid'],
 ['https://example.org:99999','Invalid'],
 ['https://maybank.com.test','Name']
];
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 try {
 const page=await browser.newPage({viewport:{width:960,height:940},offline:true});
 await page.goto(pathToFileURL(path.join(__dirname,'LinkLens.html')).href);
 const results=[];
 for (const [url,expected] of cases) {
   await page.fill('#url',url);
   await page.click('form button');
   const output=await page.innerText('#result');
   const flags=await page.locator('#result li:has(.flag) span').allTextContents();
   const actual=output.startsWith('Invalid')?'Invalid':flags.map(x=>x.split(' — ')[0]).join(', ')||'None';
   const id=results.length+1;
   results.push({id,url,expected,actual,pass:expected===actual,output});
   console.log(id,expected,actual);
   if ([1,5,7].includes(id)) await page.screenshot({path:path.join(__dirname,'case'+id+'.png'),fullPage:true});
 }
 fs.writeFileSync(path.join(__dirname,'evidence.json'),JSON.stringify(results,null,2));
 assert(results.every(r=>r.pass));
 await page.setViewportSize({width:375,height:810});
 for (const b of await page.locator('[data-url]').all()) {
  await b.click();
  assert.match(await page.innerText('#result'),/Parsed host/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await page.click('#clear');
 assert.equal(await page.inputValue('#url'),'');
 assert.match(await page.innerText('#result'),/Ready to check/);
 console.log('Mobile sample controls and reset passed.');
 } finally {await browser.close();}
})();
