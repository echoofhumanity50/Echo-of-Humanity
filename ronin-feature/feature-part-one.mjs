// Pure build transform. Apply only to the six generated Ronin landing pages after chapter generation.
export function featurePartOne(input, section, metadata) {
  if (!section.includes('id="ronin-player"') || !section.includes('/part-one.mp4') ||
      (section.match(/class="chapter-choice"/g)||[]).length!==8) throw Error('Check film section');
  const start = input.indexOf('<section class="wrap section" id="film"');
  const end = input.indexOf('</section>',start);
  if (start<0 || end<0) throw Error('Unexpected landing page');
  const old = input.slice(start,end+10);
  if (!old.includes('episode-08.mp4') && !old.includes('part-one.mp4')) throw Error('Reconcile updated feature');
  let result = (input.slice(0,start)+section.trim()+input.slice(end+10)).replace(/<title>.*?<\/title>/,'<title>'+metadata['og:title']+'</title>');
  for (const [key,value] of Object.entries(metadata)) {
    const tag = new RegExp('(<meta (?:property|name)="'+key+'" content=")[^"]*"');
    if (!tag.test(result)) throw Error('Missing '+key);
    result = result.replace(tag,(_,prefix)=>prefix+value.replaceAll('&','&amp;').replaceAll('"','&quot;')+'"');
  }
  return result;
}
