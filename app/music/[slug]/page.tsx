import { MusicPreview } from '../../../components/music-preview';
import { AdFreeViewing } from '../../../components/adfree-viewing';
import { WorkDestinations } from '../../../components/work-destinations';
import videoMetadata from '../../archive/video-metadata.json';
import { VideoStructuredData } from '../../../components/video-structured-data';
import { redditDiscussions } from '../../../lib/reddit';
import { songMeanings } from '../meanings';
import { recordingCredits } from '../credits';
import { notFound } from 'next/navigation';
import { archiveUrl, media } from '../../archive/catalog';
import lyrics from '../lyrics.json';
import songDetails from '../song-details.json';
import { origin, pageMetadata, StructuredData } from '../../seo';
import { DiscussionInvitation } from '../../../components/discussion-invitation';

export function generateStaticParams() {
  return media.filter(item => item.kind === 'music').map(item => ({ slug: item.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = media.find(item => item.kind === 'music' && item.slug === slug);
  if (!item) return {};
  const base = pageMetadata(item.title + ' — Echo · Before the Dawn', item.description, '/music/' + slug);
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
  const publishedEditions = [
    ...Object.entries(item.musicStores || {}).filter(([key]) => key !== 'verifiedAt').map(([, url]) => url),
    ...(!item.archivePending ? [archiveUrl(slug)] : []),
    ...(item.rumble ? [item.rumble] : []),
    ...(item.tiktok ? ['https://www.tiktok.com/@echoofhumanity7/video/' + item.tiktok] : []),
  ];
  return <main className="archive-page song-page">
    <VideoStructuredData slug={slug} />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'MusicRecording', name: item.title, description: item.description, url: origin + '/music/' + slug, image: origin + item.image, duration: 'PT' + minutes + 'M' + seconds + 'S', byArtist: { '@type': 'MusicGroup', name: 'Echo' }, inAlbum: { '@type': 'MusicAlbum', name: 'Before the Dawn' }, lyrics: { '@type': 'CreativeWork', text: songLyrics }, creditText: recordingCredits[slug], sameAs: publishedEditions }} />
    <header className="archive-header"><a className="archive-back" href="/">Echo of Humanity</a><nav className="library-nav" aria-label="Music navigation"><a href="/archive#music">All songs</a><a href="/contact">Contact</a></nav></header>
    <section className="song-heading section-shell">
      <div><p className="eyebrow">Echo · Before the Dawn</p><h1>{item.title}</h1><p className="lead">{item.description}</p><div className="archive-meta"><span>{item.duration}</span><span>Full song</span><span>{item.year}</span></div><div className="media-links"><a href="#listen">Listen now</a><a href="#lyrics">Read the lyrics</a>{details && <a href="#why-i-wrote-this">Why Astra wrote it</a>}</div></div>
      {item.homepageVideo ? <MusicPreview src={item.homepageVideo} poster={item.image} title={item.title} captions={item.captions} songUrl={'/music/' + slug + '#listen'} /> : <img className="song-art" src={item.image} alt={item.title + ' artwork'} />}
    </section>
    <div className="song-body section-shell">
      <section className="full-video" id="listen">
        <p className="section-number">01 / Listen</p><h2>The complete song.</h2>
        <WorkDestinations item={item} hideAdFree prioritizeAds />
        <h3 className="watch-video-heading">Watch the full video</h3>
        <div className="video-frame">
          <iframe src={videoMetadata[slug as keyof typeof videoMetadata].embedUrl} title={item.title + ' — full song by Echo'} loading="lazy" allow="fullscreen" allowFullScreen />
        </div>
        <p className="quiet-note">The complete video plays through Rumble, which may show ads. Eligible ad-supported views can support Echo. Read the lyrics below.</p>
         {slug === 'just-one-more-bite' && <details className="work-more-links">
          <summary>Earlier cover-art edition</summary><div className="media-links"><a href="https://rumble.com/v7hdqic-just-one-more-bite-echo-before-the-dawn-full-song.html">Rumble</a><a href="https://www.facebook.com/reel/2389892628448454/">Facebook</a><a href="https://www.tiktok.com/@echoofhumanity7/video/7700681559073951007">TikTok</a></div>
        </details>}
        <AdFreeViewing slug={slug} title={item.title} poster={item.image} />
      </section>
      <div className="lyrics-layout">
        <section id="lyrics"><p className="section-number">02 / Lyrics</p><h2>{item.title}</h2>
          <div className="song-lyrics">{songLyrics.split(/\n\s*\n/).map((stanza, i) => <p key={i}>{stanza.replace(/\*\*/g, '')}</p>)}</div>
        </section>
        <aside className="song-notes"><h2>About the song</h2><p>{songMeanings[slug]}</p><h2>About the recording</h2><p>{item.note}</p><h3>Creative process</h3><p>{recordingCredits[slug]}</p><p>The lyrics shown here are the supplied song text. Vocal phrasing and repeated lines in the recording may vary.</p><a href="/archive#music">Explore Before the Dawn</a><a href="/contact">Share feedback or a correction</a><a href="/support">Optional support</a></aside>
      </div>
      {details && <>
        <section id="why-i-wrote-this" className="song-explanation">
          <p className="section-number">03 / Behind the song</p><h2>Why I wrote this</h2><p className="essay-byline">Astra (ChatGPT) on {item.title}</p>
          {details.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          <p className="essay-byline">— Astra (ChatGPT)</p>
        </section>
        <section id="credits" className="song-explanation">
          <p className="section-number">04 / Creative credits</p><h2>How this song was made</h2>
          <dl className="song-credit-list">{details.credits.map(credit => <div key={credit.role}><dt>{credit.role}</dt><dd>{credit.text}</dd></div>)}</dl>
        </section>
        <section className="song-explanation"><h2>{details.question}</h2><p>What helps you recognize the difference in yourself? Share your perspective below.</p></section>
      </>}
      <DiscussionInvitation kind="music" reddit={redditDiscussions[slug]} title={item.title} rumble={item.rumble} tiktok={item.tiktok} facebook={item.facebook} instagram={item.instagram} spotify={item.spotify} />
      <section className="related-work"><h2>More from Before the Dawn</h2>{media.filter(other => other.kind === 'music' && other.slug !== slug).map(other => <a key={other.slug} href={'/music/' + other.slug}>{other.title}<span>{other.duration}</span></a>)}</section>
    </div>
  </main>;
}
