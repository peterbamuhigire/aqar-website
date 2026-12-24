import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { load } from 'cheerio';
import sharp from 'sharp';

const site = 'https://aqarproperty.co.uk';
const read = name => readFileSync('dist/' + name,'utf8');
const files = readdirSync('dist',{recursive:true}).map(f => f.replaceAll('\\','/'));
const pages = new Map(files.filter(f => /^(en|fr)\/.*index\.html$/.test(f)).map(f =>
  [site + '/' + f.slice(0,-10),load(read(f))]));
const sitemap = load(read('sitemap-0.xml'),{xml:true});

test('Official Aqar artwork is used for navigation, browser icons, sharing and structured data',async()=>{
  const logo = site + '/brand/aqar-square.png';
  for (const [url,$] of pages) {
    const lang = $('html').attr('lang');
    for (const [area,src] of [['.mast','/brand/aqar.png'],['.foot','/brand/aqar-reversed.png']]) {
      const brand = $(area+' .brand');
      assert.equal(brand.attr('href'),'/'+lang+'/',url);
      assert.equal(brand.find('img').attr('src'),src,url);
      assert.match(brand.attr('aria-label'),/Aqar Property/,url);
    }
    const schemas = $('script[type="application/ld+json"]').toArray().map(el=>JSON.parse($(el).text()));
    assert.equal(schemas.find(s=>s['@type']==='Organization')?.logo,logo,url);
    const article = schemas.find(s=>s['@type']==='BlogPosting');
    if (article) assert.equal(article.publisher.logo.url,logo,url);
    else assert.equal($('meta[property="og:image"]').attr('content'),site+(lang==='fr'?'/og-fr.jpg':'/og-default.jpg'),url);
  }
  for (const $ of [...pages.values(),load(read('index.html')),load(read('404.html'))]) {
    assert.equal($('link[rel="apple-touch-icon"]').attr('href'),'/apple-touch-icon.png');
    assert.equal($('link[rel="icon"][type="image/png"]').attr('href'),'/favicon.png');
    assert.ok($('link[rel="icon"][href="/favicon.ico"]').length);
    assert.doesNotMatch($.html(),/favicon\.svg/);
  }
  assert.equal(readFileSync('dist/favicon.ico').readUInt16LE(4),3);
  for (const [path,w,h] of [['brand/aqar-square.png',512,512],['favicon.png',48,48],
    ['apple-touch-icon.png',180,180],['og-default.jpg',1200,630],['og-fr.jpg',1200,630]]) {
    const {width,height} = await sharp('dist/'+path).metadata();
    assert.deepEqual([width,height],[w,h],path);
  }
});

test('Each English and French page has a canonical URL and a reciprocal translation',()=>{
  assert.equal(pages.size,22);
  const titles = new Set(), descriptions = new Set();
  assert.equal(sitemap('url').length,pages.size);
  const entries = new Map(sitemap('url').toArray().map(el=>[sitemap(el).find('loc').text(),sitemap(el)]));
  assert.deepEqual(new Set(entries.keys()), new Set(pages.keys()));
  for (const [url,$] of pages) {
    const lang = new URL(url).pathname.split('/')[1];
    assert.equal($('html').attr('lang'),lang);
    assert.equal($('link[rel=canonical]').attr('href'),url);
    assert.equal($('meta[property="og:url"]').attr('content'),url);
    assert.equal($('h1').length,1,url);
    assert.equal($('.mast .demo-button').attr('href'),'https://demo.aqarproperty.co.uk/',url);
    assert.equal($('.mast .demo-button').text().trim(),'DEMO');
    const image = new URL($('meta[property="og:image"]').attr('content'));
    assert.ok(existsSync('dist'+image.pathname),image.href);
    for (const [set,text] of [[titles,$('title').text()],[descriptions,$('meta[name=description]').attr('content')]]) {
      assert.ok(text && !set.has(text),url+' missing or duplicate metadata');
      set.add(text);
    }
    for (const l of ['en','fr']) {
      const other = $('link[hreflang='+l+']').attr('href');
      assert.equal(entries.get(url).find('[hreflang='+l+']').attr('href'),other);
      assert.ok(pages.has(other),other);
      assert.equal(pages.get(other)('link[hreflang='+lang+']').attr('href'),url);
      if (l!==lang) assert.equal(new URL($('.switch').attr('href'),url).href,other);
    }
    $('script[type="application/ld+json"]').each((_,e)=>assert.ok(JSON.parse($(e).text())['@type']));
  }
  for(const f of ['index.html','404.html']) assert.match(read(f),/noindex/);
});

test('Page links, fragments, images and scripts resolve without the retired application',()=>{
  for (const [url,$] of pages) {
    assert.doesNotMatch($.html(),/property\.chwezi\.co\.za|aqar\.peter|SCREENSHOT-|localhost|127\.0\.0\.1/);
    $('a[href],img[src],script[src],link[rel=stylesheet],form[action]').each((_,el)=>{
      const href = $(el).attr('href') ?? $(el).attr('src') ?? $(el).attr('action');
      const target = new URL(href,url);
      if (target.origin!==site) return;
      const page = pages.get(site + target.pathname);
      if (target.pathname.endsWith('/')) assert.ok(page,url+' -> '+href);
      else assert.ok(existsSync('dist'+target.pathname),url+' -> '+href);
      if (target.hash) assert.ok(page?.(target.hash).length,url+' -> '+href);
    });
    $('img[src]').each((_,el)=>{
      assert.ok($(el).is('[alt][width][height]'),url+' missing image attributes');
    });
  }
  assert.doesNotMatch(read('llms.txt'),/property\.chwezi\.co\.za|aqar\.peter/);
});

test('Tour and contact journeys are present in both languages without JavaScript',()=>{
  const root = load(read('index.html'));
  assert.equal(root('meta[http-equiv="refresh"]').length,0);
  for(const lang of ['en','fr']) {
    assert.ok(root('a[href="/'+lang+'/"]').length);
    const base = site+'/'+lang+'/';
    const home = pages.get(base), tour = pages.get(base+'demo/'), contact = pages.get(base+'contact/');
    assert.equal(home('.opening .demo-button').attr('href'),'https://demo.aqarproperty.co.uk/');
    assert.equal(home('.opening .text-link').attr('href'),'/'+lang+'/demo/');
    assert.equal(tour('.stop').length,6);
    assert.equal(tour('.stop .zoom img').length,6);
    assert.equal(tour('.stop[hidden]').length,0);
    const stops = tour('.stop').toArray().map(el=>tour(el).attr('id'));
    assert.equal(home('.portfolio').attr('href'),'/'+lang+'/demo/#properties');
    assert.equal(home('.tasks li a').length,4);
    stops.forEach((id,i)=>{
      const links = tour('#'+id+' .step-links a').toArray().map(el=>tour(el).attr('href'));
      assert.deepEqual(links,[stops[i-1],stops[i+1]].filter(Boolean).map(s=>'#'+s));
    });
    assert.equal(tour('.consult a').attr('href'),'/'+lang+'/contact/');
    assert.ok(contact('a[href="mailto:info@aqarproperty.co.uk"]').length);
    assert.ok(contact('a[href="https://wa.me/256784464178"]').length);
    assert.ok(contact('form[method=post][action="/api/contact.php"]').length);
    for (const id of ['name','email','phone','message']) assert.ok(contact('label[for='+id+']').length);
  }
});
