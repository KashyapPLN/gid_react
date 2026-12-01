import * as React from 'react';
import { CartControl } from './IncDecCounter';
import { RatingPill } from './Cards';
import { formatPrice, hideOnError } from '../utils/format';

/** Row-style menu item: details on the left, image with ADD control on the right. */
function MainMenuCard({ item }) {
  const { name, price, pic, category, quantitydisplay, description, rating, offer } = item;
  return (
    <article className="menu-item">
      <div className="menu-item-info">
        {category && <img className="diet-icon" src={category} alt="" onError={hideOnError} />}
        <h3 className="menu-item-name">{name}</h3>
        <div className="menu-item-price">
          {formatPrice(price)}
          {quantitydisplay && <span className="muted"> · {quantitydisplay}</span>}
        </div>
        <div className="menu-item-tags">
          <RatingPill rating={rating} />
          {offer && <span className="offer-tag">{offer}</span>}
        </div>
        {description && <p className="menu-item-desc">{description}</p>}
      </div>
      <div className="menu-item-media">
        <img src={pic} alt={name} loading="lazy" onError={hideOnError} />
        <div className="menu-item-cta">
          <CartControl item={item} size="sm" />
        </div>
      </div>
    </article>
  );
}

export default MainMenuCard;
