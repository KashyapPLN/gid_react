import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { API } from '../global';

const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

/**
 * Single source of truth for the cart. Items are matched by name (as before)
 * and every change is persisted to `${API}/cart/<uId>_cart`.
 */
export default function useCart(uId) {
  const [cartItem, setCartItem] = useState([]);
  const cartRef = useRef(cartItem);
  const loadedFor = useRef(null);
  const cartExists = useRef(false);
  const saveQueue = useRef(Promise.resolve());

  // Load the saved cart once the user is known.
  useEffect(() => {
    if (!uId || loadedFor.current === uId) return;
    loadedFor.current = uId;
    fetch(`${API}/cart/${uId}_cart`)
      .then((res) => res.json())
      .then((res) => {
        if (res && Array.isArray(res.item)) {
          cartExists.current = true;
          const items = res.item.filter((i) => i.qty > 0);
          cartRef.current = items;
          setCartItem(items);
        }
      })
      .catch((err) => console.log(err));
  }, [uId]);

  // Saves are queued so rapid taps on +/- reach the server in order.
  const persist = useCallback(
    (items) => {
      if (!uId) return;
      saveQueue.current = saveQueue.current
        .then(async () => {
          if (!cartExists.current) {
            await fetch(`${API}/cart`, {
              method: 'POST',
              headers: jsonHeaders,
              body: JSON.stringify({ _id: `${uId}_cart`, item: items }),
            }).catch(() => {});
            cartExists.current = true;
          }
          await fetch(`${API}/cart/${uId}_cart`, {
            method: 'POST',
            headers: jsonHeaders,
            body: JSON.stringify(items),
          });
        })
        .catch((err) => console.log(err));
    },
    [uId]
  );

  const changeQty = useCallback(
    (item, delta) => {
      const prev = cartRef.current;
      const existing = prev.find((i) => i.name === item.name);
      let next;
      if (!existing) {
        if (delta <= 0) return;
        next = [...prev, { ...item, qty: delta }];
      } else {
        next = prev
          .map((i) => (i.name === item.name ? { ...i, qty: i.qty + delta } : i))
          .filter((i) => i.qty > 0);
      }
      cartRef.current = next;
      setCartItem(next);
      persist(next);
    },
    [persist]
  );

  const add = useCallback((item) => changeQty(item, 1), [changeQty]);
  const remove = useCallback((item) => changeQty(item, -1), [changeQty]);

  // Local reset after an order; the server cart is deleted by the checkout flow.
  const clear = useCallback(() => {
    cartRef.current = [];
    cartExists.current = false;
    setCartItem([]);
  }, []);

  const qtyOf = useCallback(
    (name) => cartItem.find((i) => i.name === name)?.qty || 0,
    [cartItem]
  );

  const totals = useMemo(
    () => ({
      count: cartItem.reduce((n, i) => n + i.qty, 0),
      price: cartItem.reduce((n, i) => n + i.qty * i.price, 0),
    }),
    [cartItem]
  );

  return { items: cartItem, add, remove, clear, qtyOf, ...totals };
}
