import { featurePartOne } from './ronin-feature/feature-part-one.mjs';
// Build the Ronin sequence from the published movie and earlier chapter pages.
// Do not promote a chapter based only on a calendar date or the presence of a file.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const dir = 'dist/client/ronin';
const source = 'public/ronin';
const read = path => readFileSync(path, 'utf8');
const emit = (path, html) => {
  const target = resolve(dir, path);
  mkdirSync(target, { recursive: true });
  writeFileSync(resolve(target, 'index.html'), html);
};
const z = n => String(n).padStart(2, '0');
const required = (html, pattern, desc) => {
  const value = html.match(pattern)?.[1];
  if (!value) throw new Error('Missing ' + desc);
  return value;
};
const home = read(source + '/index.html');
const latest = Number(required(home, /<video[^>]+src="[^"]*episode-(\d+)\.mp4"/, 'live chapter'));
const title = required(home, /<h2 id="film-title">([^<]+)<\/h2>/, 'film title');
const titles = { [latest]: title };
const pages = {};
for (let n=1; n<latest; n++) {
  pages[n] = read(source + '/chapters/' + z(n) + '/index.html');
  titles[n] = required(pages[n], /<h1[^>]*>([^<]+)<\/h1>/, 'chapter ' + n);
}
const dates = {6:'2026-12-15',7:'2026-12-18',8:'2026-12-22'};
const scheduled = {6:'What Makes a Samurai',7:'The Last Checkpoint',8:'A Promise Broken'};
const beacon = required(read('dist/client/index.html'), /(<script [^>]*src="https:\/\/static\.cloudflareinsights\.com\/beacon.min.js"[^>]*><\/script>)/, 'site analytics');
const css = `<style>
.story-path {display:flex;align-items:center;justify-content:space-between;gap:16px 32px;flex-wrap:wrap;margin:22px 0 12px;padding:20px 0;border-block:1px solid var(--line)}
.story-path p,.story-path h3 {margin:0}
.story-path .eyebrow{font-size:11px;letter-spacing:.14em;color:var(--red)}
.story-path h3{font:normal clamp(23px,3vw,32px)/1.2 Georgia,serif;margin-top:5px}
.story-path time{font-size:15px;color:var(--muted)}
.story-path .text-link,.return-options a{color:var(--red);font-weight:600;text-decoration:underline;text-underline-offset:4px}
.story-path a:focus-visible,.return-options a:focus-visible{outline:2px solid var(--red);outline-offset:5px}
.return-options{display:flex;align-items:baseline;flex-wrap:wrap;column-gap:28px;row-gap:10px;margin:1rem 0;font:15px/1.55 system-ui,sans-serif}
.return-options span{color:var(--muted)}
.film-links{gap:8px 22px;font-size:14px}
@media(max-width:680px){.story-path{margin:15px 0;padding:16px 0;gap:13px}.story-path .button{width:100%;text-align:center;justify-content:center;white-space:normal}.return-options{display:grid;gap:10px}.story-path h3{font-size:24px}}
</style>`;
function page(html) {
  return html.replace('</head>', css+'\n</head>').replace('</body>',beacon+'\n</body>');
}
function after(n, hub=false) {
  const next=n+1, date=dates[next];
  const link = (num) => '/ronin/chapters/'+z(num)+'/';
  const jump = hub?'':'/ronin/';
  let action;
  if(n < latest) {
    action = `<div><p class="eyebrow">UP NEXT · CHAPTER ${z(next)}</p><h3>${titles[next]}</h3></div>
      <a class="button primary" href="${link(next)}">Watch Chapter ${z(next)} →</a>`;
  } else if(date) {
    const start=date+'T18:00:00-06:00';
    const when=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'long',month:'long',day:'numeric'}).format(new Date(start));
    action = `<div><p class="eyebrow">UP NEXT · CHAPTER ${z(next)}</p><h3>${scheduled[next]}</h3>
      <time datetime="${start}">Scheduled for ${when} at 6 p.m. Central</time></div>
      <a class="text-link" href="${link(1)}">Start with Chapter 01 →</a>`;
  } else {
    action = `<div><p class="eyebrow">BEYOND THE FILM</p><h3>Read the complete story.</h3></div>
      <a class="button primary" href="${jump}#editions">Choose an edition →</a>`;
  }
  const books = n < latest || date ? `<a href="${jump}#editions">Read Ronin in prose or as a graphic novel</a>` : `<a href="${jump}#sample">Read the opening pages</a>`;
  return `<nav class="story-path" aria-label="Continue watching">${action}</nav>
    <div class="return-options"><a href="/ronin/#film">Watch Part One · Chapters 1–8</a>${books}<span><a href="/subscribe">Get monthly Echo updates</a> · Films, books, music and conversations</span></div>`;
}
const screen = required(home, /(<video id="ronin-player"[\s\S]*?<\/video>)/, 'video');
const platforms = required(home, /(<div class="actions film-links"[\s\S]*?<\/div>)/, 'platform options');
const label = 'Chapter '+z(latest);
const start = '/ronin/chapters/'+z(latest)+'/';
pages[latest]=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Ronin ${label} | Echo of Humanity</title>
<meta name="description" content="Watch ${title}, ${label} of Ronin: A Matter of Duty. Explore the earlier chapters and read the story in prose or as a graphic novel.">
<link rel="canonical" href="https://echoofhumanity.net${start}">
<link rel="icon" type="image/svg+xml" href="../../assets/mark.svg">
<link rel="stylesheet" href="../../ronin.css"></head><body>
<header class="masthead wrap"><a class="wordmark" href="../../"><span class="seal" aria-hidden="true">R</span> RONIN</a><a class="text-link" href="../../#chapters-title">Earlier chapters →</a></header>
<main class="wrap section"><p class="eyebrow">RONIN: A MATTER OF DUTY · CHAPTER ${z(latest)}</p>
<h1 class="chapter-watch-title">${title}</h1>
<div class="film-screen">${screen.replaceAll('"./assets/', '"../../assets/')}</div>
${platforms}
<a class="text-link" href="../${z(latest-1)}/">← Chapter ${z(latest-1)} · ${titles[latest-1]}</a>
</main></body></html>`;
// These first-party paths show the same chapter without redirects. Existing
// aggregate analytics can separate landing paths, never a unique viewer.
function aliases(html, suffix='') {
  for (const network of ['ig','fb','ru','tt','yt']) {
    const src = suffix ? html.replaceAll('"../'+z(Number(suffix)-1)+'/"','"/ronin/chapters/'+z(Number(suffix)-1)+'/"')
      : html.replaceAll('"./assets/','"/ronin/assets/').replaceAll('"./chapters/','"/ronin/chapters/').replaceAll('"./ronin.', '"/ronin/ronin.');
    emit(network+'/'+suffix,src.replace('</head>','<meta name="robots" content="noindex,follow"></head>'));
  }
}
function chapterPreview(html,n) {
  const title = required(html, /<title>([^<]+)<\/title>/, 'chapter title');
  const desc = required(html, /<meta name="description" content="([^"]+)"/, 'chapter description');
  const address = 'https://echoofhumanity.net/ronin/chapters/'+z(n)+'/';
  const image = 'https://echoofhumanity.net/ronin/assets/episode-'+z(n)+'.png';
  const tags = Object.entries({
    'og:type':'website','og:site_name':'Echo of Humanity','og:title':title,'og:description':desc,
    'og:url':address,'og:image':image,'og:image:alt':title,'twitter:card':'summary_large_image',
    'twitter:image':image,'twitter:image:alt':title
  }).map(([key,value])=>'<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+value+'">');
  return html.replace('</head>',tags.join('\n')+'\n</head>');
}
function withFilmLinks(input,n) {
  // Public film IDs in the receiving laptop receipts through December 23.
  const filmIds = [null,'UC8B-qGGNLM','55O610br9CQ','rTEW3OwCnkk','7cSHy4w5p-s','3G0qfQ7CyvY','gbIYgDrvsNU','8CqKqPwQ_rk','g7ovuiGLF28'];
  const links = n === 2 ? [
    ['Rumble','https://rumble.com/v7iubzy-ronin-a-matter-of-duty-episode-02-the-hidden-cargo.html'],
    ['Facebook','https://www.facebook.com/reel/1162014312878675/'],
    ['TikTok','https://www.tiktok.com/@echoofhumanity7/video/7711777156010888479']
  ] : [];
  if (filmIds[n]) links.push(['YouTube','https://www.youtube.com/watch?v='+filmIds[n]]);
  const extra = links.filter(([,url])=>!input.includes(url))
    .map(([name,url])=>'<a class="text-link" href="'+url+'">Watch on '+name+'</a>').join('\n');
  if (!extra) return input;
  const group = /(<div class="actions film-links"[^>]*>[\s\S]*?)(<\/div>)/;
  return group.test(input) ? input.replace(group, '$1'+extra+'$2')
    : input.replace('</main>', '<div class="actions film-links" role="group" aria-label="Watch Chapter '+z(n)+' on other platforms">'+extra+'</div></main>');
}
const main=page(withFilmLinks(home,latest).replace(platforms,after(latest,true)+'\n'+platforms)
  .replace('<a href="#top">Back to top','<a href="/">Explore Echo of Humanity</a><a href="/privacy">Privacy</a><a href="#top">Back to top'));
// Generate Chapter 08 from its original source before featuring the combined film.
const filmHome = featurePartOne(main, read('ronin-feature/film-section.html'), JSON.parse(read('ronin-feature/page-metadata.json')));
emit('',filmHome);
aliases(filmHome.replace('src="./ronin.js"', 'src="/ronin/reader.js"'));
writeFileSync(resolve(dir,'reader.js'),read(source+'/ronin.js').replaceAll('./assets/', '/ronin/assets/'));
for(let n=1;n<=latest;n++){
  const input=withFilmLinks(pages[n],n)
    .replace('Watch the latest chapter','Watch Part One')
    .replace('Earlier chapters →','All chapters →');
  if(!input.includes('episode-'+z(n)+'.mp4')||!existsSync(resolve(dir,'assets/episode-'+z(n)+'.mp4')))throw Error('Missing chapter video '+n);
  const html=page(input.replace(/(<\/video>\s*<\/div>)/,'$1\n'+after(n))
    .replace('</main>', '<p class="return-options"><a href="/">Explore Echo of Humanity</a><a href="/privacy">Privacy</a></p></main>'));
  const preview=chapterPreview(html,n);
  emit('chapters/'+z(n),preview);
  aliases(preview,z(n));
}
console.log('Ronin chapter links prepared through '+z(latest));
