import type { Metadata } from 'next';

export const origin = 'https://echoofhumanity.net';
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${origin}${path}`;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Echo of Humanity', type: 'website', locale: 'en_US', images: [{ url: `${origin}/echo-share.jpg`, width: 1200, height: 630, alt: 'Echo of Humanity — conversations, music and books' }] },
    twitter: { card: 'summary_large_image', title, description, images: [`${origin}/echo-share.jpg`] },
    robots: { index: true, follow: true },
  };
}
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function UtilityFooter() {
  return <div className="utility-footer section-shell"><a href="/">Echo of Humanity</a><a href="/conversations">Podcasts</a><a href="/music">Music</a><a href="/contact">Contact</a><a href="/subscribe">Monthly email</a><a href="/support">Support & transparency</a><a href="/privacy">Privacy</a><a href="https://www.facebook.com/echoofhumanitynet" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.instagram.com/echoofhumanitynet/" target="_blank" rel="noreferrer">Instagram</a><a href="https://open.spotify.com/show/0Q0ZD69F1wQCajG5ONvRFT" target="_blank" rel="noreferrer">Spotify podcast</a></div>;
}
