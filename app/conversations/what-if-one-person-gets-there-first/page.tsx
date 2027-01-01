import { media } from '../../archive/catalog';
import videos from '../../archive/video-metadata.json';
import { WorkDestinations } from '../../../components/work-destinations';
import { VideoStructuredData } from '../../../components/video-structured-data';
import { pageMetadata, origin } from '../../seo';
import sections from './transcript.json';

const slug = 'what-if-one-person-gets-there-first';
const item = media.find(entry => entry.slug === slug)!;
const base = pageMetadata(item.title + ' | The Future, Episode 1 of 5', item.description, '/conversations/' + slug);
export const metadata = { ...base, openGraph: { ...base.openGraph, images: [origin + item.image] } };

export default function TheFutureOne() {
  return <main className="archive-page">
    <VideoStructuredData slug={slug} />
    <header className="archive-header"><a className="archive-back" href="/">Echo of Humanity</a>
      <nav className="library-nav"><a href="/conversations">All conversations</a><a href="/contact">Contact</a></nav></header>
    <section className="song-heading section-shell">
      <div><p className="eyebrow">Echo Conversations · January 1, 2027</p><h1>{item.title}</h1>
        <p className="lead">{item.description}</p>
        <div className="archive-meta"><span>{item.duration}</span><span>6 chapters</span></div>
        <div className="media-links"><a href="#listen">Watch now</a><a href="#chapters">Chapters</a><a href="#transcript">Read the transcript</a></div>
      </div>
      <img className="song-art" src={item.image} alt="A welder works on the side of a ship at dusk inside a ring of gold and blue light." />
    </section>
    <div className="archive-content">
      <section className="full-video" id="listen"><h2>Watch the conversation.</h2>
        {item.rumble ? <WorkDestinations item={item} hideAdFree /> : <>
          <div className="work-primary-links">
            <a className="work-primary" href={item.spotify} target="_blank" rel="noreferrer">Listen on Spotify</a>
            {item.facebook && <a className="work-secondary" href={item.facebook} target="_blank" rel="noreferrer">Watch on Facebook</a>}
          </div>
          <div className="media-links">
            {item.tiktok && <a href={'https://www.tiktok.com/@echoofhumanity7/video/'+item.tiktok} target="_blank" rel="noreferrer">Full episode on TikTok</a>}
            {item.instagram && <a href={item.instagram} target="_blank" rel="noreferrer">Shipyard clip on Instagram</a>}
          </div>
        </>}
        <div className="video-frame"><iframe src={videos[slug].embedUrl} title={item.title} loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen /></div>
      </section>
      <aside className="archive-note">
        <strong>If the welder has a right to leave with the skill, does the intelligence have a right to leave him?</strong>
        <p>The shipyard is a thought experiment. Echo and Astra disagree about what would count as evidence of machine consciousness and whether anyone is deliberately trying to create it.</p>
        <div className="media-links"><a href="/contact">Tell us what you would ask before taking the chip</a><a href="/subscribe">Follow The Future in Echo’s newsletter</a><a href={item.captions}>English captions (VTT)</a></div>
      </aside>
      <section id="chapters" className="archive-context"><h2>Chapters</h2><ol>{sections.map((s,i)=>
        <li key={s.ts}><a href={'#chapter-'+i}>{s.ts} · {s.title}</a></li>)}</ol></section>
      <section className="transcript-part" id="transcript"><h2>The complete conversation.</h2>
        <p>Adapted from a written conversation between Echo and Astra, an AI. Brian narrates the Human and Astra voices the Agent. Both voices are synthetic. Cover art was generated with AI.</p>
        {sections.map((s,i)=><section key={s.ts}><h3 id={'chapter-'+i}>{s.ts} · {s.title}</h3>
          {s.turns.map(p=><article className="transcript-message" key={p.at}>
            <div className="transcript-speaker" style={{color:p.role==='HUMAN'?'#f4b55d':'#3fdcff'}}>{p.role} · {p.at}</div>
            <div className="transcript-copy">{p.text.split('\n\n').map((line,j)=><p key={j}>{line}</p>)}</div>
          </article>)}
        </section>)}
      </section>
    </div>
    <footer className="archive-footer"><a href="/conversations">More conversations</a><a href="/">Echo of Humanity</a></footer>
  </main>;
}
