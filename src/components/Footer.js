import * as React from 'react';
import { Link } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import { Brand } from './Header';

const socials = [
  { label: 'Facebook', href: 'http://www.facebook.com', icon: <FacebookIcon /> },
  { label: 'Instagram', href: 'http://www.instagram.com', icon: <InstagramIcon /> },
  { label: 'Twitter', href: 'http://www.twitter.com', icon: <TwitterIcon /> },
  { label: 'YouTube', href: 'http://www.youtube.com', icon: <YouTubeIcon /> },
  { label: 'E-mail', href: 'http://www.gmail.com', icon: <MailOutlineRoundedIcon /> },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p className="muted">Authentic Indian desserts, made fresh every day and delivered to your door.</p>
          <div className="footer-social">
            {socials.map((s) => (
              <IconButton key={s.label} component="a" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} size="small">
                {s.icon}
              </IconButton>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h3>Explore</h3>
          <Link to="/menu">Menu</Link>
          <Link to="/search">Search</Link>
          <Link to="/user/orders">My orders</Link>
        </div>
        <div className="footer-col">
          <h3>Company</h3>
          <span>Our services</span>
          <span>Careers</span>
          <Link to="/help">Help &amp; FAQ</Link>
        </div>
        <div className="footer-col">
          <h3>Legal</h3>
          <span>Privacy policy</span>
          <span>Terms &amp; conditions</span>
        </div>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} The Great Indian Dessert. All rights reserved.
      </div>
    </footer>
  );
}
