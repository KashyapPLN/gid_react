import React, { useCallback, useEffect, useRef, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';

const banners = [
  { src: 'https://i.postimg.cc/prsFvLWN/Sketch003.jpg', alt: 'Donuts — 15% off on Monday, Wednesday and Friday' },
  { src: 'https://i.postimg.cc/VL5SM1s6/Sketch004.jpg', alt: 'Dessert offer' },
  { src: 'https://i.postimg.cc/pdr1MmPv/Sketch002.jpg', alt: 'Dessert offer' },
  { src: 'https://i.postimg.cc/Qddx8cNB/Sketch001.jpg', alt: 'Dessert offer' },
];

/** Swipeable offers carousel built on CSS scroll-snap (native touch scrolling on mobile). */
function Slides() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[i];
    if (slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.children[0]?.offsetWidth || 1;
    setActive(Math.round(track.scrollLeft / width));
  };

  useEffect(() => {
    if (paused) return undefined;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;
    const t = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      scrollToIndex(atEnd ? 0 : active + 1);
    }, 5000);
    return () => clearInterval(t);
  }, [active, paused, scrollToIndex]);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="carousel-track" ref={trackRef} onScroll={onScroll}>
        {banners.map((b, i) => (
          <div className="carousel-slide" key={b.src}>
            <img src={b.src} alt={b.alt} loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <IconButton className="carousel-nav prev" aria-label="Previous offer" onClick={() => scrollToIndex(Math.max(0, active - 1))}>
        <ChevronLeftRoundedIcon />
      </IconButton>
      <IconButton className="carousel-nav next" aria-label="Next offer" onClick={() => scrollToIndex(Math.min(banners.length - 1, active + 1))}>
        <ChevronRightRoundedIcon />
      </IconButton>
      <div className="carousel-dots" role="tablist" aria-label="Offers">
        {banners.map((b, i) => (
          <button
            key={b.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Offer ${i + 1}`}
            className={i === active ? 'active' : ''}
            onClick={() => scrollToIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default Slides;
