import * as React from 'react';
import { NavLink } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import RestaurantMenuRoundedIcon from '@mui/icons-material/RestaurantMenuRounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import HelpRoundedIcon from '@mui/icons-material/HelpRounded';
import { useApp } from '../context/AppContext';

// Bottom tab bar shown on small screens only (see .mobile-nav in App.css).
export default function MobileNav() {
  const { uId, cart, openLogin } = useApp();
  const cls = ({ isActive }) => `mobile-nav-item${isActive ? ' active' : ''}`;

  return (
    <nav className="mobile-nav" aria-label="Primary">
      <NavLink to="/" end className={cls}>
        <HomeRoundedIcon />
        <span>Home</span>
      </NavLink>
      <NavLink to="/menu" className={cls}>
        <RestaurantMenuRoundedIcon />
        <span>Menu</span>
      </NavLink>
      <NavLink to="/cart" className={cls}>
        <Badge badgeContent={cart.count} color="primary">
          <ShoppingBagRoundedIcon />
        </Badge>
        <span>Cart</span>
      </NavLink>
      <NavLink to="/help" className={cls}>
        <HelpRoundedIcon />
        <span>Help</span>
      </NavLink>
      {uId ? (
        <NavLink to="/user" className={cls}>
          <PersonRoundedIcon />
          <span>Account</span>
        </NavLink>
      ) : (
        <button type="button" className="mobile-nav-item" onClick={openLogin}>
          <PersonRoundedIcon />
          <span>Sign in</span>
        </button>
      )}
    </nav>
  );
}
