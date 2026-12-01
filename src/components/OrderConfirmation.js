import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import { formatPrice } from '../utils/format';

const REDIRECT_SECONDS = 8;

function OrderConfirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (seconds <= 0) {
      navigate('/');
      return undefined;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, navigate]);

  return (
    <div className="page container narrow">
      <div className="surface-card pad-lg confirm-card">
        <svg className="success-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" fill="none" />
          <path fill="none" d="M15 27 l7 7 l15 -16" />
        </svg>
        <h1>Order placed!</h1>
        <p className="muted">Thank you for your order. We’re preparing your sweets now.</p>
        {state?.orderId && (
          <div className="confirm-meta">
            <div>
              <span className="muted small">Order ID</span>
              <strong>#{state.orderId}</strong>
            </div>
            {state.total != null && (
              <div>
                <span className="muted small">Amount paid</span>
                <strong>{formatPrice(state.total)}</strong>
              </div>
            )}
          </div>
        )}
        <div className="confirm-actions">
          <Button variant="outlined" onClick={() => navigate('/user/orders')}>
            View my orders
          </Button>
          <Button variant="contained" onClick={() => navigate('/menu')}>
            Continue shopping
          </Button>
        </div>
        <p className="muted small">Taking you home in {seconds}s…</p>
      </div>
    </div>
  );
}

export default OrderConfirmation;
