import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { load } from 'cheerio';

const site = 'https://aqarproperty.co.uk';
const read = name => readFileSync('dist/' + name,'utf8');
const files = readdirSync('dist',{recursive:true}).map(f => f.replaceAll('\\','/'));
const pages = new Map(files.filter(f => /^(en|fr)\/.*index\.html$/.test(f)).map(f =>
  [site + '/' + f.slice(0,-10),load(read(f))]));
const sitemap = load(read('sitemap-0.xml'),{xml:true});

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
  for(const lang of ['en','fr']) {
    const base = site+'/'+lang+'/';
    const home = pages.get(base), tour = pages.get(base+'demo/'), contact = pages.get(base+'contact/');
    assert.equal(home('.opening .demo-button').attr('href'),'https://demo.aqarproperty.co.uk/');
    assert.equal(home('.opening .text-link').attr('href'),'/'+lang+'/demo/');
    assert.equal(tour('.stop').length,6);
    assert.equal(tour('.stop .zoom img').length,6);
    assert.equal(tour('.stop[hidden]').length,0);
    assert.equal(tour('.consult a').attr('href'),'/'+lang+'/contact/');
    assert.ok(contact('a[href="mailto:info@aqarproperty.co.uk"]').length);
    assert.ok(contact('a[href="https://wa.me/256784464178"]').length);
    assert.ok(contact('form[method=post][action="/api/contact.php"]').length);
    for (const id of ['name','email','phone','message']) assert.ok(contact('label[for='+id+']').length);
  }
});
