import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import { EmptyState } from './CartCard';
import { formatPrice } from '../utils/format';

const formatDate = (value) => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
};

export default function AllOrders({ orders }) {
  const navigate = useNavigate();

  if (!orders.length) {
    return (
      <EmptyState
        title="No orders yet"
        text="When you place an order, it will show up here."
        action={<Button variant="outlined" onClick={() => navigate('/menu')}>Start ordering</Button>}
      />
    );
  }

  return (
    <div className="orders-list">
      {orders.map((order) => {
        const items = order.orderItem || [];
        const total = items.reduce((t, i) => t + (Number(i.price) || 0) * (Number(i.qty) || 0), 0);
        return (
          <article key={order._id} className="order-card">
            <header className="order-head">
              <div>
                <strong>Order #{order._id}</strong>
                <span className="muted small">{formatDate(order.orderDateTime)}</span>
              </div>
              {total > 0 && <span className="order-total">{formatPrice(total)}</span>}
            </header>
            <div className="order-thumbs">
              {items.slice(0, 4).map((item) => (
                <img key={item.name} src={item.pic} alt="" loading="lazy" />
              ))}
            </div>
            <ul className="order-items">
              {items.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <span className="muted">× {item.qty}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
