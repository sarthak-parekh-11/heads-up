import { useState, useEffect } from 'react';
import type { GameCard, GameCategory } from '../types';
import { getCardImageSrc } from '../data/cards';

interface CardVisualProps {
  card: GameCard;
  category?: GameCategory;
  className?: string;
  objectPosition?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function CardVisual({
  card,
  category,
  className = '',
  size = 'lg',
}: CardVisualProps) {
  const src = getCardImageSrc(card);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [src, card.id]);

  // Portraits look best framed toward the top so faces are never cropped!
  const isPortrait = card.categoryId === 'actors' || card.categoryId === 'characters';
  const imgPosition = isPortrait ? 'object-top' : 'object-center';
  const fallbackBg = category?.cardBg || 'linear-gradient(135deg, #581c87 0%, #be185d 55%, #ea580c 100%)';

  const emojiSize =
    size === 'sm' ? 'text-3xl' : size === 'md' ? 'text-6xl' : 'text-7xl sm:text-8xl';

  const showFallback = !src || errored;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl shadow-inner ${className}`}
      style={{ background: fallbackBg }}
    >
      {/* Decorative soft radial highlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.45), transparent 55%)',
        }}
      />

      {!showFallback && !loaded && (
        <div className="skeleton-shimmer absolute inset-0 z-10" />
      )}

      {!showFallback ? (
        <img
          src={src}
          alt={card.label}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`relative z-10 h-full w-full object-cover transition-opacity duration-300 ${imgPosition} ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/15 backdrop-blur-md shadow-xl ring-2 ring-white/30">
            <span className={`${emojiSize} drop-shadow-lg select-none`} role="img" aria-label={card.label}>
              {card.emoji}
            </span>
          </div>
          {size !== 'sm' && (
            <span className="mt-3 rounded-full bg-black/25 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/90">
              {category?.shortName || 'Party Card'}
            </span>
          )}
        </div>
      )}

      {/* Subtle inner glass border */}
      <div className="pointer-events-none absolute inset-0 z-20 rounded-3xl ring-1 ring-inset ring-white/25" />
    </div>
  );
}
