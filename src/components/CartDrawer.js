import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { CartPanel } from './CartCard';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';

export default function CartDrawer({ open, onClose }) {
  const { cart } = useApp();
  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ className: 'side-drawer' }}>
      <div className="drawer-head">
        <span className="drawer-title">
          Your cart {cart.count > 0 && <span className="muted">({cart.count})</span>}
        </span>
        <IconButton aria-label="Close cart" onClick={onClose}>
          <CloseRoundedIcon />
        </IconButton>
      </div>
      <div className="drawer-body">
        <CartPanel onNavigate={onClose} />
      </div>
    </Drawer>
  );
}

/** Sticky "View cart" bar shown above the mobile tab bar when the cart has items. */
export function FloatingCartBar() {
  const { cart } = useApp();
  const navigate = useNavigate();
  if (cart.count === 0) return null;
  return (
    <button type="button" className="floating-cart" onClick={() => navigate('/cart')}>
      <span className="floating-cart-left">
        <ShoppingBagRoundedIcon fontSize="small" />
        <span>
          {cart.count} item{cart.count > 1 ? 's' : ''} · <strong>{formatPrice(cart.price)}</strong>
        </span>
      </span>
      <span className="floating-cart-right">
        View cart <ChevronRightRoundedIcon fontSize="small" />
      </span>
    </button>
  );
}
