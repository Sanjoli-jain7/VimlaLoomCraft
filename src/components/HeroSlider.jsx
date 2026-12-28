import { useEffect, useRef, useState } from 'react';
import { heroSlides } from '../data/heroSlides';
import '../styles/hero-slider.css';

const INTERVAL = 6500;

function Slide({ slide, index, active }) {
  // One h1 per page: the first slide carries it.
  const Heading = index === 0 ? 'h1' : 'h2';
  return (
    <div
      className={`hs-slide hs-slide--${slide.layout} ${active ? 'is-active' : ''}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${heroSlides.length}`}
      aria-hidden={!active}
    >
      <div className="hs-media">
        {slide.images.map((img) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            style={{ objectPosition: img.position }}
            fetchpriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>
      <div className="hs-copy">
        {slide.eyebrow && <p className="hs-eyebrow">{slide.eyebrow}</p>}
        <Heading className="hs-title">{slide.headline}</Heading>
        <p className="hs-text">{slide.text}</p>
        <a href={slide.cta.href} className="btn hs-cta">
          {slide.cta.label}
        </a>
      </div>
    </div>
  );
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const touchX = useRef(null);
  const count = heroSlides.length;
  const go = (i) => setCurrent((i + count) % count);

  // Never auto-advance for people who ask for less motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return undefined;
    const t = setTimeout(() => setCurrent((c) => (c + 1) % count), INTERVAL);
    return () => clearTimeout(t);
  }, [playing, held, current, count]);

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 45) go(current + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      className="hs"
      aria-roledescription="carousel"
      aria-label="Vimla Loom Crafts highlights"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
    >
      <div className="hs-frame">
        {heroSlides.map((slide, i) => (
          <Slide key={slide.id} slide={slide} index={i} active={i === current} />
        ))}
        <div className="hs-topshade" aria-hidden="true" />
      </div>

      <div className="hs-controls">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`hs-dot ${i === current ? 'is-active' : ''}`}
            onClick={() => go(i)}
            aria-label={`Show slide ${i + 1}: ${slide.headline}`}
            aria-current={i === current}
          >
            <span />
          </button>
        ))}
        <button
          type="button"
          className="hs-toggle"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause slides' : 'Play slides'}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
          </svg>
        </button>
      </div>
    </section>
  );
}
