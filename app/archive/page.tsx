import { ArchiveRedirect } from '../../components/archive-redirect';
import { pageMetadata, origin, StructuredData } from '../seo';

export const metadata = pageMetadata('Explore the Archives — Echo of Humanity', 'Choose the Echo Conversations podcast archive or Before the Dawn music archive.', '/archive');

export default function ArchiveDirectory() {
  return <main className="archive-page library-page">
    <ArchiveRedirect />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Echo archives', url: origin + '/archive', mainEntity: { '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Echo Conversations — Podcasts', url: origin + '/conversations' }, { '@type': 'ListItem', position: 2, name: 'Before the Dawn — Music', url: origin + '/music' }] } }} />
    <header className="archive-header"><a className="archive-back" href="/">Echo of Humanity</a><nav className="library-nav" aria-label="Collections"><a href="/conversations">Podcasts</a><a href="/music">Music</a></nav></header>
    <section className="archive-hero"><div><p className="eyebrow">Explore the work</p><h1>The archives.</h1></div><div className="archive-summary"><p>Choose a collection to watch, listen and explore.</p></div></section>
    <div className="archive-content"><div className="media-grid">
      <article className="media-card" id="conversations"><div className="media-copy"><p className="kicker">Podcasts</p><h2><a href="/conversations">Echo Conversations</a></h2><p>Full episodes, transcripts and chapters exploring AI and humanity.</p><a className="text-link" href="/conversations">Explore all episodes →</a></div></article>
      <article className="media-card" id="music"><div className="media-copy"><p className="kicker">Original music</p><h2><a href="/music">Before the Dawn</a></h2><p>Complete songs, music videos, lyrics and listening links.</p><a className="text-link" href="/music">Explore all songs →</a></div></article>
    </div></div>
  </main>;
}
