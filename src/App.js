import { useCallback, useEffect, useMemo, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import './App.css';

import { AppContext } from './context/AppContext';
import useCart from './hooks/useCart';
import { API } from './global';
import { getCookie, deleteCookie } from './utils/format';

import Header from './components/Header';
import MobileNav from './components/MobileNav';
import CartDrawer, { FloatingCartBar } from './components/CartDrawer';
import Footer from './components/Footer';
import Home from './components/Home';
import ItemMenu from './components/ItemMenu';
import Login from './components/Login';
import HelpFaq from './components/Help';
import UserDetails from './components/UserDetails';
import CartPage from './components/CartCard';
import Checkout from './components/Checkout';
import { SearchResults } from './components/Search';
import OrderConfirmation from './components/OrderConfirmation';
import ResetPassword from './components/ResetPassword';
import AddandRemove from './components/AddandRemove';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuList, setMenuList] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [userId, setUserId] = useState('anonymous');
  const [uId, setUId] = useState('');
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const cart = useCart(uId);
  const isAdmin = uId === 'admin';

  useEffect(() => {
    fetch(`${API}/desserts`)
      .then((res) => res.json())
      .then((list) => setMenuList(Array.isArray(list) ? list : []))
      .catch((err) => console.log(err))
      .finally(() => setMenuLoading(false));
  }, []);

  // Restore the session from the token cookie on load and after each login.
  useEffect(() => {
    const token = getCookie('token');
    if (!token) return;
    fetch(`${API}/user/validateuser/${token}`)
      .then((res) => res.json())
      .then((val) => {
        if (val?.user?.id) setUId(val.user.id);
      })
      .catch((err) => console.log(err));
  }, [userId]);

  // Close drawers on navigation.
  useEffect(() => {
    setCartOpen(false);
  }, [location.pathname]);

  const notify = useCallback((message, severity = 'info') => {
    setToast({ message, severity, key: Date.now() });
  }, []);

  const requireLogin = useCallback(
    (message = 'Please sign in to add items to your cart') => {
      if (uId) return true;
      notify(message, 'warning');
      setLoginOpen(true);
      return false;
    },
    [uId, notify]
  );

  const logout = useCallback(() => {
    deleteCookie('token');
    window.sessionStorage.clear();
    setUserId('anonymous');
    setUId('');
    navigate('/');
    window.location.reload();
  }, [navigate]);

  const ctx = useMemo(
    () => ({
      uId,
      isAdmin,
      cart,
      menuList,
      menuLoading,
      notify,
      requireLogin,
      logout,
      openLogin: () => setLoginOpen(true),
      closeLogin: () => setLoginOpen(false),
      openCart: () => setCartOpen(true),
      setUserId,
    }),
    [uId, isAdmin, cart, menuList, menuLoading, notify, requireLogin, logout]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return menuList.filter(
      (p) => p.name?.toLowerCase().includes(q) || p.type?.toLowerCase().includes(q)
    );
  }, [menuList, searchQuery]);

  const handleSearch = (value) => {
    setSearchQuery(value);
    if (location.pathname !== '/search') navigate('/search');
  };
  const clearSearch = () => {
    setSearchQuery('');
    navigate('/');
  };

  const hideCartBar = ['/checkout', '/cart', '/orderconfirmation'].includes(location.pathname);

  return (
    <AppContext.Provider value={ctx}>
      <div className={`app-shell ${isAdmin ? 'is-admin' : ''}`}>
        <Header searchQuery={searchQuery} onSearch={handleSearch} onClearSearch={clearSearch} />

        <main className="app-main">
          <Routes>
            <Route path="/" element={isAdmin ? <AddandRemove /> : <Home />} />
            <Route path="/login" element={<div className="page container narrow"><div className="surface-card pad-lg"><Login /></div></div>} />
            {!isAdmin && (
              <>
                <Route path="/menu" element={<ItemMenu />} />
                <Route path="/help" element={<HelpFaq />} />
                <Route path="/user" element={<UserDetails initialTab="address" />} />
                <Route path="/user/addresses" element={<UserDetails initialTab="address" />} />
                <Route path="/user/orders" element={<UserDetails initialTab="orders" />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/resetpwd" element={<div className="page container narrow"><ResetPassword /></div>} />
                <Route path="/search" element={<SearchResults query={searchQuery} results={searchResults} />} />
                <Route path="/orderconfirmation" element={<OrderConfirmation />} />
              </>
            )}
            <Route path="*" element={isAdmin ? <AddandRemove /> : <Home />} />
          </Routes>
        </main>

        {!isAdmin && <Footer />}
        {!isAdmin && !hideCartBar && <FloatingCartBar />}
        {!isAdmin && <MobileNav />}
        {!isAdmin && <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />}

        <Drawer
          anchor="right"
          open={loginOpen && !uId}
          onClose={() => setLoginOpen(false)}
          PaperProps={{ className: 'side-drawer' }}
        >
          <div className="drawer-head">
            <span className="drawer-title">Welcome</span>
            <IconButton aria-label="Close" onClick={() => setLoginOpen(false)}>
              <CloseRoundedIcon />
            </IconButton>
          </div>
          <div className="drawer-body">
            <Login />
          </div>
        </Drawer>

        <Snackbar
          key={toast?.key}
          open={Boolean(toast)}
          autoHideDuration={3500}
          onClose={(_, reason) => reason !== 'clickaway' && setToast(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          className="app-toast"
        >
          {toast ? (
            <Alert variant="filled" severity={toast.severity} onClose={() => setToast(null)} sx={{ width: '100%' }}>
              {toast.message}
            </Alert>
          ) : (
            <span />
          )}
        </Snackbar>
      </div>
    </AppContext.Provider>
  );
}

export default App;
