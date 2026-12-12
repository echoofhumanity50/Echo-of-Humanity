import { media } from '../../archive/catalog';
import videos from '../../archive/video-metadata.json';
import { WorkDestinations } from '../../../components/work-destinations';
import { VideoStructuredData } from '../../../components/video-structured-data';
import { pageMetadata, origin } from '../../seo';
import sections from './transcript.json';

const slug = 'banning-one-shade-of-pink';
const item = media.find(entry => entry.slug === slug)!;
const base = pageMetadata(item.title + ' | Congressional stock trading', item.description, '/conversations/' + slug);
export const metadata = { ...base, openGraph: { ...base.openGraph, images: [origin + item.image] } };

export default function Pink() {
  return <main className="archive-page">
    <VideoStructuredData slug={slug} />
    <header className="archive-header"><a className="archive-back" href="/">Echo of Humanity</a>
      <nav className="library-nav"><a href="/conversations">All conversations</a><a href="/contact">Contact</a></nav></header>
    <section className="song-heading section-shell">
      <div><p className="eyebrow">Echo Conversations · December 12, 2026</p><h1>{item.title}</h1>
        <p className="lead">{item.description}</p>
        <div className="archive-meta"><span>23:15</span><span>8 chapters</span></div>
        <div className="media-links"><a href="#listen">Watch now</a><a href="#chapters">Chapters</a><a href="#transcript">Read the transcript</a></div>
      </div>
      <img className="song-art" src={item.image} alt={item.title} />
    </section>
    <div className="archive-content">
      <section className="full-video" id="listen"><h2>Watch the conversation.</h2>
        <WorkDestinations item={item} />
        <div className="video-frame"><iframe src={videos[slug].embedUrl} title={item.title} loading="lazy" allow="fullscreen" allowFullScreen /></div>
      </section>
      <aside className="archive-note">
        <strong>Where the bill stood when we spoke</strong>
        <p>We recorded this conversation on December 10, 2026. The <a href="https://clerk.house.gov/Votes/2026346">House vote</a> was 296–126 on December 9. The Senate received the bill the next day.</p>
        <a href="https://www.govinfo.gov/content/pkg/BILLS-119hr11235eh/html/BILLS-119hr11235eh.htm">Read the House text</a> · <a href="https://www.congress.gov/bill/119th-congress/house-bill/11235/all-actions">Check subsequent actions</a>
      </aside>
      <section id="chapters" className="archive-context"><h2>Chapters</h2><ol>{sections.map((s,i)=>
        <li key={s.ts}><a href={'#chapter-'+i}>{s.ts} · {s.title}</a></li>)}</ol></section>
      <section className="transcript-part" id="transcript"><h2>The complete conversation.</h2>
        <p>Echo’s creator and Astra, an AI, discuss the bill. Both voices use synthetic narration.</p>
        {sections.map((s,i)=><section key={s.ts}><h3 id={'chapter-'+i}>{s.ts} · {s.title}</h3>
          {s.turns.map(p=><article className="transcript-message" key={p.at}>
            <div className="transcript-speaker" style={{color:p.role==='HUMAN'?'#f4b55d':'#3fdcff'}}>{p.role} · {p.at}</div>
            <div className="transcript-copy">{p.text.split('\n\n').map((line,j)=><p key={j}>{line}</p>)}</div>
          </article>)}
        </section>)}
      </section>
      <p><a href="/contact">What evidence would convince you the reform worked?</a></p>
    </div>
    <footer className="archive-footer"><a href="/conversations">More conversations</a><a href="/">Echo of Humanity</a></footer>
  </main>;
}
