import * as React from 'react';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useApp } from '../context/AppContext';

/** "+ / qty / –" stepper. Renders an ADD button when the item isn't in the cart. */
export function IncDecCounter({ qty, onInc, onDec, size = 'md', name = 'item' }) {
  if (!qty) {
    return (
      <button type="button" className={`add-btn add-btn-${size}`} onClick={onInc} aria-label={`Add ${name} to cart`}>
        ADD
        <AddRoundedIcon fontSize="inherit" className="add-btn-plus" />
      </button>
    );
  }
  return (
    <div className={`stepper stepper-${size}`} role="group" aria-label={`${name} quantity`}>
      <button type="button" onClick={onDec} aria-label={`Remove one ${name}`}>
        <RemoveRoundedIcon fontSize="inherit" />
      </button>
      <span aria-live="polite">{qty}</span>
      <button type="button" onClick={onInc} aria-label={`Add one more ${name}`}>
        <AddRoundedIcon fontSize="inherit" />
      </button>
    </div>
  );
}

/** Stepper wired to the cart, with the sign-in gate. */
export function CartControl({ item, size }) {
  const { cart, requireLogin } = useApp();
  return (
    <IncDecCounter
      size={size}
      name={item.name}
      qty={cart.qtyOf(item.name)}
      onInc={() => requireLogin() && cart.add(item)}
      onDec={() => cart.remove(item)}
    />
  );
}
