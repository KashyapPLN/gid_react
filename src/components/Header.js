import * as React from 'react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import sweets from '../sweets.png';
import { useApp } from '../context/AppContext';

export function Brand() {
  return (
    <span className="brand">
      <img src={sweets} alt="" className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">The Great Indian Dessert</span>
        <span className="brand-tag">Sweets, delivered fresh</span>
      </span>
    </span>
  );
}

function SearchBox({ value, onChange, onClear, className = '' }) {
  return (
    <div className={`search-box ${className}`} role="search">
      <SearchRoundedIcon className="search-icon" fontSize="small" />
      <input
        type="search"
        value={value}
        placeholder="Search for rasmalai, brownies, cookies…"
        aria-label="Search desserts"
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <IconButton size="small" aria-label="Clear search" onClick={onClear}>
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      )}
    </div>
  );
}

export default function Header({ searchQuery, onSearch, onClearSearch }) {
  const { uId, isAdmin, cart, openLogin, openCart, logout } = useApp();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const go = (path) => {
    setAnchorEl(null);
    navigate(path);
  };

  return (
    <header className="site-header">
      <div className="container header-row">
        <button type="button" className="brand-btn" onClick={() => navigate('/')} aria-label="Home">
          <Brand />
        </button>

        {!isAdmin && (
          <SearchBox
            className="search-desktop"
            value={searchQuery}
            onChange={onSearch}
            onClear={onClearSearch}
          />
        )}

        <nav className="header-actions" aria-label="Main">
          {!isAdmin && (
            <>
              <NavLink to="/menu" className="nav-link hide-mobile">Menu</NavLink>
              <NavLink to="/help" className="nav-link hide-mobile">Help</NavLink>
              <IconButton aria-label={`Cart, ${cart.count} items`} onClick={openCart} className="hide-mobile">
                <Badge badgeContent={cart.count} color="primary">
                  <ShoppingBagOutlinedIcon />
                </Badge>
              </IconButton>
            </>
          )}

          {isAdmin && <span className="admin-pill">Admin console</span>}

          {uId ? (
            <>
              <IconButton
                aria-label="Account menu"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                className="account-btn"
              >
                <Avatar className="account-avatar">{uId.charAt(0).toUpperCase()}</Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                PaperProps={{ className: 'account-menu' }}
              >
                <div className="account-menu-head">
                  <span className="muted small">Signed in as</span>
                  <strong>{uId}</strong>
                </div>
                <Divider />
                {!isAdmin && (
                  <MenuItem onClick={() => go('/user')}>
                    <ListItemIcon><PersonOutlineRoundedIcon fontSize="small" /></ListItemIcon>
                    My account
                  </MenuItem>
                )}
                {!isAdmin && (
                  <MenuItem onClick={() => go('/user/orders')}>
                    <ListItemIcon><ReceiptLongOutlinedIcon fontSize="small" /></ListItemIcon>
                    My orders
                  </MenuItem>
                )}
                <MenuItem onClick={logout}>
                  <ListItemIcon><LogoutRoundedIcon fontSize="small" /></ListItemIcon>
                  Log out
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Button variant="contained" onClick={openLogin} className="signin-btn">
              Sign in
            </Button>
          )}
        </nav>
      </div>

      {!isAdmin && (
        <div className="container search-mobile-row">
          <SearchBox value={searchQuery} onChange={onSearch} onClear={onClearSearch} />
        </div>
      )}
    </header>
  );
}
