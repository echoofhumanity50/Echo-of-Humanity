import { MusicPreview } from './music-preview';
import { ArrowLeft } from 'lucide-react';
import { media, workUrl } from '../app/archive/catalog';
import { musicCollectionProcess } from '../app/music/credits';
import { origin, StructuredData } from '../app/seo';
import { DiscussionInvitation } from './discussion-invitation';
import { WorkDestinations } from './work-destinations';

export function MediaLibrary({ kind }: { kind: 'conversation' | 'music' }) {
  const isMusic = kind === 'music';
  const items = media.filter(item => item.kind === kind);
  const title = isMusic ? 'Before the Dawn' : 'Echo Conversations';
  const route = isMusic ? '/music' : '/conversations';
  const collection = isMusic ? 'https://archive.org/details/@echo_of_humanity/lists/1/before-the-dawn-%E2%80%94-full-songs' : 'https://archive.org/details/@echo_of_humanity/lists/2/echo-conversations-%E2%80%94-full-videos';
  return <main className="archive-page library-page">
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: origin + route, mainEntity: { '@type': 'ItemList', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title, url: origin + workUrl(item) })) } }} />
    <header className="archive-header">
      <a className="archive-back" href="/"><ArrowLeft size={16} aria-hidden="true" />Echo of Humanity</a>
      <nav className="library-nav" aria-label="Collections"><a href="/conversations" aria-current={!isMusic ? 'page' : undefined}>Podcasts</a><a href="/music" aria-current={isMusic ? 'page' : undefined}>Music</a></nav>
    </header>
    <section className="archive-hero">
      <div><p className="eyebrow">{isMusic ? 'The music archive' : 'The podcast archive'}</p><h1>{title}.</h1><div className="archive-meta"><span>{items.length} {isMusic ? 'songs' : 'episodes'}</span><span>Full recordings</span><span>{isMusic ? 'Lyrics & videos' : 'Video & audio'}</span></div></div>
      <div className="archive-summary">
        <p>{isMusic ? 'Original songs by Echo. Different tones, one larger search for what makes us human.' : 'Human–AI conversations about trust, autonomy, evidence, fairness and responsibility.'}</p>
        <p>{isMusic ? 'Watch the complete music videos on Rumble, where eligible ad-supported views can support Echo. Released songs are also available through the music services linked below.' : 'Watch complete conversations, listen to available episodes on Spotify, or open an episode for its transcript and chapters.'}</p>
        <a className="text-link" href="#collection">{isMusic ? 'Browse all songs' : 'Browse all episodes'} ↓</a>
      </div>
    </section>
    <div className="archive-content library-content">
      <section className="library-section" id="collection" aria-label={isMusic ? 'All songs' : 'All podcast episodes'}>
        <div className="library-heading"><h2>{isMusic ? 'All songs' : 'All episodes'}</h2><details className="work-more-links"><summary>Preservation collection</summary><a href={collection} target="_blank" rel="noreferrer">Browse this collection on Archive</a></details></div>
        {isMusic && <div className="creative-process"><h3>Behind the songs</h3><p>{musicCollectionProcess}</p></div>}
        <div className="media-grid">{items.map(item => <article className="media-card" key={item.slug}>
          {item.homepageVideo ? <div><MusicPreview src={item.homepageVideo} poster={item.image} title={item.title} captions={item.captions} songUrl={workUrl(item)} /><p className="quiet-note">{item.duration} · Official music video</p></div> : <a className="media-art" href={workUrl(item)} aria-label={'Watch ' + item.title + ' in full'}><img src={item.image} alt="" loading="lazy" /><span>{item.duration} · Full version</span></a>}
          <div className="media-copy"><p className="kicker">{item.year} · {isMusic ? 'Echo' : 'Echo Conversations'}</p><h3><a href={workUrl(item)}>{item.title}</a></h3><p>{item.description}</p>{isMusic && <p className="media-note">{item.note}</p>}<WorkDestinations item={item} prioritizeAds={isMusic}><a href={workUrl(item)}>{isMusic ? 'Song page & lyrics' : 'Conversation page & transcript'}</a></WorkDestinations></div>
        </article>)}</div>
      </section>
      {!isMusic && <aside className="archive-context"><h2>Preserving the conversation</h2><p>The original written exchanges remain the source. New video editions can update the voices and presentation while preserving the conversation. The founding exchange now appears in one complete film. Later notes stay separate. AI-generated responses are preserved as model outputs; the conversation itself does not establish consciousness or independent memory.</p><p>The conversations use AI-generated narration, with the presentation and visual credits described on each release page.</p><p><a href="/#read">Explore the book</a> · <a href="https://www.reddit.com/user/Visible-Current-3909/" target="_blank" rel="noreferrer">Continue the discussion</a> · <a href="/support">Optional support</a></p></aside>}
      <DiscussionInvitation />
    </div>
    <footer className="archive-footer"><a href={isMusic ? '/conversations' : '/music'}>{isMusic ? 'Explore the podcasts' : 'Explore the music'}</a><a className="archive-back" href="/">Return to Echo of Humanity</a></footer>
  </main>;
}
