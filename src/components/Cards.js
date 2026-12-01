import React from 'react';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { CartControl } from './IncDecCounter';
import { formatPrice, hideOnError } from '../utils/format';

export function RatingPill({ rating }) {
  const value = Number(rating);
  if (!value) return null;
  return (
    <span className={`rating-pill ${value >= 4 ? 'good' : ''}`}>
      <StarRoundedIcon fontSize="inherit" />
      {value.toFixed(1)}
    </span>
  );
}

/** Grid card used on the home page and in search results. */
function Cards({ homemenu: item }) {
  const { name, pic, price, rating, offer, type, quantitydisplay, category } = item;
  return (
    <article className="dish-card">
      <div className="dish-media">
        <img src={pic} alt={name} loading="lazy" onError={hideOnError} />
        {offer && <span className="dish-offer">{offer}</span>}
      </div>
      <div className="dish-body">
        <div className="dish-title-row">
          <h3 className="dish-name">
            {category && <img className="diet-icon" src={category} alt="" onError={hideOnError} />}
            {name}
          </h3>
          <RatingPill rating={rating} />
        </div>
        <p className="dish-meta">
          {type}
          {quantitydisplay && <span> · {quantitydisplay}</span>}
        </p>
        <div className="dish-foot">
          <span className="dish-price">{formatPrice(price)}</span>
          <CartControl item={item} />
        </div>
      </div>
    </article>
  );
}

export function DishCardSkeleton() {
  return (
    <div className="dish-card skeleton-card" aria-hidden="true">
      <div className="dish-media skeleton" />
      <div className="dish-body">
        <div className="skeleton line w70" />
        <div className="skeleton line w40" />
        <div className="skeleton line w30" />
      </div>
    </div>
  );
}

export default Cards;
