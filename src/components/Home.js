import * as React from 'react';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded';
import Slides from './Slides';
import Cards, { DishCardSkeleton } from './Cards';
import { useApp } from '../context/AppContext';
import sweets from '../sweets.png';
import { hideOnError } from '../utils/format';

export default function Home() {
  const { menuList, menuLoading } = useApp();
  const navigate = useNavigate();

  const topPicks = useMemo(() => menuList.filter((m) => Number(m.rating) >= 4), [menuList]);

  // One representative photo per category for the "craving" row.
  const categories = useMemo(() => {
    const seen = new Map();
    menuList.forEach((m) => {
      if (m.type && !seen.has(m.type)) seen.set(m.type, m.pic);
    });
    return [...seen.entries()].map(([type, pic]) => ({ type, pic }));
  }, [menuList]);

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Handcrafted Indian sweets</span>
            <h1>
              Your sweet tooth,
              <br />
              <span className="accent">delivered fresh.</span>
            </h1>
            <p className="hero-sub">
              From melt-in-the-mouth rasmalai to warm gulab jamun and fudgy brownies — order your
              favourites in a few taps.
            </p>
            <div className="hero-ctas">
              <Button size="large" variant="contained" endIcon={<ArrowForwardRoundedIcon />} onClick={() => navigate('/menu')}>
                Order now
              </Button>
              <Button size="large" variant="outlined" onClick={() => navigate('/help')}>
                How it works
              </Button>
            </div>
            <ul className="hero-perks">
              <li><BoltRoundedIcon fontSize="small" /> Quick delivery</li>
              <li><VerifiedRoundedIcon fontSize="small" /> Freshly made</li>
              <li><LocalOfferRoundedIcon fontSize="small" /> Daily offers</li>
            </ul>
          </div>
          <div className="hero-art" aria-hidden="true">
            <img src={sweets} alt="" />
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Offers for you</h2>
        </div>
        <Slides />
      </section>

      {categories.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2>What are you craving?</h2>
          </div>
          <div className="category-rail">
            {categories.map((c) => (
              <button
                type="button"
                key={c.type}
                className="category-tile"
                onClick={() => navigate(`/menu?category=${encodeURIComponent(c.type)}`)}
              >
                <span className="category-img">
                  <img src={c.pic} alt="" loading="lazy" onError={hideOnError} />
                </span>
                <span className="category-label">{c.type}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="container section">
        <div className="section-head">
          <div>
            <h2>Top rated near you</h2>
            <p className="muted">Our most-loved desserts, rated 4★ and above</p>
          </div>
          <Button endIcon={<ArrowForwardRoundedIcon />} onClick={() => navigate('/menu')} className="hide-mobile">
            Full menu
          </Button>
        </div>
        <div className="dish-grid">
          {menuLoading
            ? Array.from({ length: 8 }).map((_, i) => <DishCardSkeleton key={i} />)
            : topPicks.map((item) => <Cards key={item.id ?? item.name} homemenu={item} />)}
        </div>
        <div className="center mt-lg">
          <Button size="large" variant="outlined" onClick={() => navigate('/menu')}>
            Explore the full menu
          </Button>
        </div>
      </section>
    </div>
  );
}
