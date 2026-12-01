import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { IncDecCounter } from './IncDecCounter';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';
import sweets from '../sweets.png';

export function EmptyState({ title, text, action, image = sweets }) {
  return (
    <div className="empty-state">
      {image && <img src={image} alt="" />}
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  );
}

/** Cart contents + total + checkout button. Used in the drawer, menu sidebar and /cart page. */
export function CartPanel({ onNavigate, compact = false }) {
  const { cart, uId, requireLogin } = useApp();
  const navigate = useNavigate();

  const go = (path) => {
    onNavigate?.();
    navigate(path);
  };

  if (cart.items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        text="Add something sweet from the menu to get started."
        action={
          <Button variant="outlined" onClick={() => go('/menu')}>
            Browse menu
          </Button>
        }
      />
    );
  }

  return (
    <div className={`cart-panel ${compact ? 'compact' : ''}`}>
      <ul className="cart-list">
        {cart.items.map((item) => (
          <li key={item.name} className="cart-line">
            {!compact && <img src={item.pic} alt="" className="cart-thumb" loading="lazy" />}
            <div className="cart-line-info">
              <span className="cart-line-name">{item.name}</span>
              <span className="muted small">
                {formatPrice(item.price)}
                {item.quantitydisplay ? ` · ${item.quantitydisplay}` : ''}
              </span>
            </div>
            <IncDecCounter
              size="sm"
              name={item.name}
              qty={item.qty}
              onInc={() => cart.add(item)}
              onDec={() => cart.remove(item)}
            />
            <span className="cart-line-total">{formatPrice(item.qty * item.price)}</span>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <div className="summary-row total">
          <span>Item total</span>
          <span>{formatPrice(cart.price)}</span>
        </div>
        <Button
          fullWidth
          size="large"
          variant="contained"
          endIcon={<ArrowForwardRoundedIcon />}
          onClick={() => {
            if (uId || requireLogin('Please sign in to checkout')) go('/checkout');
          }}
        >
          Checkout
        </Button>
      </div>
    </div>
  );
}

/** Full-page cart (mobile tab bar target). */
export default function CartPage() {
  const { cart } = useApp();
  return (
    <div className="page container narrow">
      <div className="page-head">
        <h1 className="page-title">Your cart</h1>
        {cart.count > 0 && <span className="muted">{cart.count} item{cart.count > 1 ? 's' : ''}</span>}
      </div>
      <div className="surface-card pad">
        <CartPanel />
      </div>
    </div>
  );
}
