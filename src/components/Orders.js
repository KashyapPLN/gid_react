import * as React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Skeleton from '@mui/material/Skeleton';
import { API } from '../global';
import { useApp } from '../context/AppContext';
import AllOrders from './AllOrders';

export default function Orders() {
  const { uId } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uId) return;
    axios
      .get(`${API}/user/orders/${uId}`)
      .then((res) => setOrders(Array.isArray(res.data) ? res.data.slice().reverse() : []))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [uId]);

  if (loading) {
    return (
      <div className="orders-list">
        {[0, 1].map((i) => (
          <Skeleton key={i} variant="rounded" height={120} />
        ))}
      </div>
    );
  }

  return <AllOrders orders={orders} />;
}
