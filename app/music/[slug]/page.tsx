import videoMetadata from '../../archive/video-metadata.json';
import { VideoStructuredData } from '../../../components/video-structured-data';
import { songMeanings } from '../meanings';
import { recordingCredits } from '../credits';
import { notFound } from 'next/navigation';
import { archiveUrl, media } from '../../archive/catalog';
import lyrics from '../lyrics.json';
import songDetails from '../song-details.json';
import { origin, pageMetadata, StructuredData } from '../../seo';

export function generateStaticParams() {
  return media.filter(item => item.kind === 'music').map(item => ({ slug: item.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = media.find(item => item.kind === 'music' && item.slug === slug);
  if (!item) return {};
  const edition = item.homepageVideo ? 'Official Music Video' : 'Full Song';
  const base = pageMetadata(item.title + ' — ' + edition + ' · Echo of Humanity', item.description, '/music/' + slug);
  return {
    ...base,
    openGraph: { ...base.openGraph, images: [{ url: origin + item.image, alt: item.title }] },
    twitter: { card: 'summary_large_image', title: item.title, description: item.description, images: [origin + item.image] },
  };
}
export default async function Song({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = media.find(item => item.kind === 'music' && item.slug === slug);
  if (!item) notFound();
  const songLyrics = lyrics[slug as keyof typeof lyrics];
  const details = songDetails[slug as keyof typeof songDetails];
  const [minutes, seconds] = item.duration.split(':');
  const archive = item.archivePending ? undefined : archiveUrl(slug);
  const publishedEditions = [
    ...Object.entries(item.musicStores || {}).filter(([key]) => key !== 'verifiedAt').map(([, url]) => url),
    ...(archive ? [archive] : []),
    ...(item.rumble ? [item.rumble] : []),
    ...(item.tiktok ? ['https://www.tiktok.com/@echoofhumanity7/video/' + item.tiktok] : []),
  ];
  const services = item.musicStores;
  const hasServices = services?.spotify || services?.appleMusic || services?.youtubeMusic || services?.itunes;
  const bite = slug === 'just-one-more-bite';
  const edition = item.homepageVideo ? 'Official music video' : 'Full song';
  const video = videoMetadata[slug as keyof typeof videoMetadata];
  const credits = bite ? item.note : recordingCredits[slug];
  const alternatives = item.facebook || item.instagram || item.youtube || item.tiktok || archive || bite;
  return <main className="song-watch">
    <VideoStructuredData slug={slug} />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'MusicRecording', name: item.title, description: item.description, url: origin + '/music/' + slug, image: origin + item.image, duration: 'PT' + minutes + 'M' + seconds + 'S', byArtist: { '@type': 'MusicGroup', name: 'Echo' }, inAlbum: { '@type': 'MusicAlbum', name: 'Before the Dawn' }, lyrics: { '@type': 'CreativeWork', text: songLyrics }, creditText: credits, sameAs: publishedEditions }} />
    <header className="watch-top">
      <a className="watch-brand" href="/"><img src="/apple-touch-icon.png" alt="" width="32" height="32" />Echo of Humanity</a>
      <div role="navigation" aria-label="Music"><a href="/music#collection">All songs</a><a href="/contact">Contact</a></div>
    </header>
    <div className="watch-title">
      <div><p className="watch-label">Echo · Before the Dawn</p><h1>{item.title}</h1></div>
      <p>{edition} &nbsp;·&nbsp; {item.duration}</p>
    </div>
    <div id="listen">
      {'contentUrl' in video && item.homepageVideo && !item.rumble ? (
        <video controls playsInline controlsList="nodownload" preload="metadata" aria-label={item.title} poster={item.image} src={item.homepageVideo} style={{width:'100%', aspectRatio:'16 / 9', display:'block'}}>
          {item.captions && <track kind="captions" label="English" srcLang="en" src={item.captions} />}
        </video>
      ) : <>
      <iframe src={'embedUrl' in video ? video.embedUrl : undefined} title={item.title + ' — ' + edition + ' by Echo'} allow="fullscreen" allowFullScreen />
      <p>Rumble may show ads. Eligible views help support Echo.</p>
      </>}
    </div>
    {hasServices && <div className="watch-stores">
      <span className="watch-label">Listen or buy</span>
      {services?.spotify && <a href={services.spotify}>Spotify</a>}
      {services?.appleMusic && <a href={services.appleMusic}>Apple Music</a>}
      {services?.youtubeMusic && <a href={services.youtubeMusic}>YouTube Music</a>}
      {services?.itunes && <a href={services.itunes}>Buy on iTunes</a>}
    </div>}
    <p className="watch-intro">{bite ? 'He’s sweating. His heart is racing. Across the table, a piece of cake needs its edges straightened.' : item.description}</p>
    <details id="lyrics">
      <summary>Lyrics</summary>
      <div className="watch-stanzas">{songLyrics.split(/\n\s*\n/).map((stanza, i) => <p key={i}>{stanza.replace(/\*\*/g, '')}</p>)}</div>
    </details>
    <details id="credits">
      <summary>Story and credits</summary>
      <p>{bite ? 'The joke works because the singer takes every bite seriously. He starts out bracing for the confrontation of his life. Then the food arrives.' : songMeanings[slug]}</p>
      <p>{credits}</p>
      {details && <>
        <h2 id="why-i-wrote-this">Why I wrote this</h2>
        <p>Astra (ChatGPT) on {item.title}</p>
        {details.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        <p>— Astra (ChatGPT)</p>
        <h2>How this song was made</h2>
        <dl>{details.credits.map(credit => <div key={credit.role}><dt>{credit.role}</dt><dd>{credit.text}</dd></div>)}</dl>
        <p>{details.question}</p>
      </>}
    </details>
    {alternatives && <details className="watch-editions">
      <summary>Other video editions</summary>
      {bite && <h3>Official video</h3>}
      <p>
        {item.youtube && <a href={item.youtube}>YouTube</a>}
        {item.facebook && <a href={item.facebook}>Facebook</a>}
        {item.instagram && <a href={item.instagram}>Instagram</a>}
        {item.tiktok && <a href={'https://www.tiktok.com/@echoofhumanity7/video/' + item.tiktok}>TikTok</a>}
        {!bite && archive && <a href={archive}>Internet Archive · ad-free</a>}
      </p>
      {bite && <>
        <h3>Earlier cover-art recording</h3>
        <p>
          {archive && <a href={archive}>Internet Archive · ad-free</a>}
          <a href="https://rumble.com/v7hdqic-just-one-more-bite-echo-before-the-dawn-full-song.html">Rumble</a>
          <a href="https://www.facebook.com/reel/2389892628448454/">Facebook</a>
          <a href="https://www.tiktok.com/@echoofhumanity7/video/7700681559073951007">TikTok</a>
        </p>
      </>}
    </details>}
    <footer><span>Echo of Humanity &nbsp;·&nbsp; {item.year}</span><a href="/subscribe">Get monthly Echo updates</a><a href="/support">Support Echo</a></footer>
  </main>;
}
