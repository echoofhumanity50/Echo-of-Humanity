'use client';

import { useEffect, useRef, useState } from 'react';

export function MusicPreview({ src, poster, title, captions, songUrl }: {
  src: string;
  poster: string;
  title: string;
  captions?: string;
  songUrl: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [previewPaused, setPreviewPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const updatePlayback = () => {
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (started) return;
      if (previewPaused || reducedMotion.matches) {
        video.pause();
        return;
      }
      // A blocked autoplay leaves the poster and explicit play button available.
      void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    }, { threshold: 0.2 });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
    reducedMotion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      reducedMotion.removeEventListener('change', updatePlayback);
    };
  }, [started, previewPaused, failed]);

  function playWithSound() {
    const video = videoRef.current;
    if (!video) return;
    document.querySelectorAll<HTMLVideoElement>('.music-preview video').forEach(other => {
      if (other !== video && !other.muted) other.pause();
    });
    video.currentTime = 0;
    video.muted = false;
    setStarted(true);
    void video.play().catch(() => {
      video.muted = true;
      setStarted(false);
      setPreviewPaused(true);
    });
  }

  return <div className="music-preview">
    {failed ? <a href={songUrl}><img src={poster} alt={title + ' — open the song page'} /></a> : <>
      <video ref={videoRef} src={src} poster={poster} muted={!started} loop={!started}
        playsInline preload="none" controls={started} controlsList="nodownload"
        aria-label={title + ' — music video'}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}>
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
      </video>
      {!started && <button type="button" tabIndex={-1} aria-hidden="true" className="music-preview-hit" onClick={playWithSound} />}
      {!started && <div className="music-preview-actions">
        <button type="button" aria-label={'Play ' + title + ' with sound'} className="music-preview-play" onClick={playWithSound}>Play with sound</button>
        {(playing || previewPaused) && <button type="button" className="music-preview-pause" onClick={() => setPreviewPaused(value => !value)}>{previewPaused ? 'Resume preview' : 'Pause preview'}</button>}
      </div>}
    </>}
  </div>;
}
