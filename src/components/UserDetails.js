import * as React from 'react';
import { useEffect, useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import LockResetRoundedIcon from '@mui/icons-material/LockResetRounded';
import PhoneIphoneRoundedIcon from '@mui/icons-material/PhoneIphoneRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import Address from './Address';
import Orders from './Orders';
import ResetPassword from './ResetPassword';
import UpdateUserMobile from './UpdateUserMobile';
import { EmptyState } from './CartCard';
import { useApp } from '../context/AppContext';

const sections = [
  { key: 'address', label: 'Addresses', icon: <LocationOnOutlinedIcon /> },
  { key: 'orders', label: 'Orders', icon: <ReceiptLongOutlinedIcon /> },
  { key: 'password', label: 'Password', icon: <LockResetRoundedIcon /> },
  { key: 'phone', label: 'Phone', icon: <PhoneIphoneRoundedIcon /> },
];

export default function UserDetails({ initialTab = 'address' }) {
  const { uId, openLogin, logout } = useApp();
  const [tab, setTab] = useState(initialTab);
  const desktop = useMediaQuery('(min-width:900px)');

  useEffect(() => setTab(initialTab), [initialTab]);

  if (!uId) {
    return (
      <div className="page container narrow">
        <EmptyState
          title="Sign in to view your account"
          text="Manage addresses, orders and account details."
          action={<Button variant="contained" onClick={openLogin}>Sign in</Button>}
        />
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="profile-head">
        <Avatar className="profile-avatar">{uId.charAt(0).toUpperCase()}</Avatar>
        <div>
          <h1 className="page-title">{uId}</h1>
          <p className="muted">Manage your addresses, orders and account</p>
        </div>
        <Button variant="outlined" startIcon={<LogoutRoundedIcon />} onClick={logout} className="hide-mobile profile-logout">
          Log out
        </Button>
      </div>

      <div className="account-layout">
        <nav className="surface-card account-nav">
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            orientation={desktop ? 'vertical' : 'horizontal'}
            variant={desktop ? 'standard' : 'scrollable'}
            allowScrollButtonsMobile
          >
            {sections.map((s) => (
              <Tab key={s.key} value={s.key} label={s.label} icon={s.icon} iconPosition="start" className="account-tab" />
            ))}
          </Tabs>
        </nav>

        <section className="surface-card pad account-content">
          {tab === 'address' && (
            <>
              <h2 className="card-title">Delivery address</h2>
              <Address />
            </>
          )}
          {tab === 'orders' && (
            <>
              <h2 className="card-title">Past orders</h2>
              <Orders />
            </>
          )}
          {tab === 'password' && <ResetPassword embedded />}
          {tab === 'phone' && <UpdateUserMobile />}
        </section>
      </div>

      <Button fullWidth variant="outlined" startIcon={<LogoutRoundedIcon />} onClick={logout} className="show-mobile mt-lg">
        Log out
      </Button>
    </div>
  );
}
