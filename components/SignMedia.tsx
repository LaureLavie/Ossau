'use client';

import { RotateCcw, Snail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import type { Media } from '@/lib/types';

function One({ media, label }: { media: Media; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [slow, setSlow] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (video.current) video.current.playbackRate = slow ? 0.5 : 1;
  }, [slow]);

  return (
    <figure className="space-y-2 text-center">
      {failed ? (
        <p role="alert" className="rounded-2xl bg-parchemin p-4">
          Le signe ne s’affiche pas. Vérifie la connexion Internet.
        </p>
      ) : media.type === 'video' ? (
        <>
          <video ref={video} src={asset(media.url)} autoPlay muted loop playsInline aria-label={label} onError={() => setFailed(true)} className="mx-auto max-h-72 w-full rounded-2xl bg-ardoise/5" />
          <div className="flex justify-center gap-2">
            <button
              type="button"
              className="bouton min-h-11 text-base"
              onClick={() => {
                if (!video.current) return;
                video.current.currentTime = 0;
                void video.current.play().catch(() => {});
              }}
            >
              <RotateCcw size={18} /> Revoir
            </button>
            <button type="button" aria-pressed={slow} className={`bouton min-h-11 text-base ${slow ? 'bouton-choisi' : ''}`} onClick={() => setSlow((s) => !s)}>
              <Snail size={18} /> Au ralenti
            </button>
          </div>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(media.url)} alt={label} onError={() => setFailed(true)} className="mx-auto max-h-60 rounded-2xl" />
      )}
      <figcaption className="text-xs text-brume">
        {media.page ? (
          <a href={media.page} target="_blank" rel="noopener noreferrer" className="underline">
            {media.author} · {media.license}
          </a>
        ) : (
          `${media.author} · ${media.license}`
        )}
      </figcaption>
    </figure>
  );
}

/** Un signe, ou un mot épelé lettre après lettre (sans dire les réponses dans les textes). */
export function SignMedia({ media, reveal }: { media: Media[]; reveal?: string }) {
  const [index, setIndex] = useState(0);
  if (media.length === 1) return <One media={media[0]} label={reveal ?? 'Signe à reconnaître'} />;
  return (
    <div className="space-y-2 text-center">
      <One key={index} media={media[index]} label={`Lettre ${index + 1}`} />
      <div className="flex items-center justify-center gap-3">
        <button type="button" className="bouton min-h-11" disabled={index === 0} onClick={() => setIndex(index - 1)} aria-label="Lettre précédente">←</button>
        <span className="font-bold">Lettre {index + 1} sur {media.length}</span>
        <button type="button" className="bouton min-h-11" disabled={index === media.length - 1} onClick={() => setIndex(index + 1)} aria-label="Lettre suivante">→</button>
      </div>
    </div>
  );
}
