import * as React from 'react';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import GooglePayButton from '@google-pay/button-react';
import { v4 as uuid } from 'uuid';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import Address from './Address';
import { EmptyState } from './CartCard';
import { IncDecCounter } from './IncDecCounter';
import { useApp } from '../context/AppContext';
import { API } from '../global';
import { formatPrice } from '../utils/format';

export default function Checkout() {
  const { cart, uId, openLogin } = useApp();
  const navigate = useNavigate();
  const [proceed, setProceed] = useState(false);
  const [payment, setPayment] = useState(false);
  const receivedData = useCallback((exists) => setProceed(exists), []);

  if (!uId) {
    return (
      <div className="page container narrow">
        <EmptyState
          title="Sign in to checkout"
          text="Your cart is saved to your account."
          action={<Button variant="contained" onClick={openLogin}>Sign in</Button>}
        />
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="page container narrow">
        <EmptyState
          title="Nothing to checkout"
          text="Your cart is empty. Add a treat or two first."
          action={<Button variant="contained" onClick={() => navigate('/menu')}>Browse menu</Button>}
        />
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="page-head">
        <h1 className="page-title">Checkout</h1>
      </div>

      <div className="checkout-layout">
        <section className="surface-card pad checkout-address">
          <h2 className="step-title">
            <span className="step-num">1</span>
            <LocationOnOutlinedIcon fontSize="small" /> Delivery address
          </h2>
          <Address parentCallback={receivedData} />
        </section>

        <aside className="surface-card pad checkout-summary">
          <h2 className="card-title">Order summary</h2>
          <ul className="summary-list">
            {cart.items.map((item) => (
              <li key={item.name}>
                <img src={item.pic} alt="" className="cart-thumb sm" />
                <div className="cart-line-info">
                  <span className="cart-line-name">{item.name}</span>
                  <span className="muted small">{item.quantitydisplay}</span>
                </div>
                <IncDecCounter size="sm" name={item.name} qty={item.qty} onInc={() => cart.add(item)} onDec={() => cart.remove(item)} />
                <span className="cart-line-total">{formatPrice(item.qty * item.price)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row">
            <span>Item total</span>
            <span>{formatPrice(cart.price)}</span>
          </div>
          <div className="summary-row total">
            <span>To pay</span>
            <span>{formatPrice(cart.price)}</span>
          </div>
        </aside>

        <section className="surface-card pad checkout-payment">
          <h2 className="step-title">
            <span className="step-num">2</span>
            <PaymentsOutlinedIcon fontSize="small" /> Payment
          </h2>
          {!proceed ? (
            <p className="muted">Add a delivery address to continue to payment.</p>
          ) : !payment ? (
            <Button size="large" variant="contained" fullWidth onClick={() => setPayment(true)}>
              Proceed to pay {formatPrice(cart.price)}
            </Button>
          ) : (
            <Payment />
          )}
          <p className="secure-note">
            <LockRoundedIcon fontSize="inherit" /> Payments are processed securely by Google Pay
          </p>
        </section>
      </div>
    </div>
  );
}

export function Payment() {
  const { cart, uId } = useApp();
  const navigate = useNavigate();
  const cartItem = cart.items;

  const small_id = uuid().slice(0, 8);

  function deleteCart() {
    fetch(`${API}/cart/${uId}_cart`, { method: 'DELETE' })
      .then((data) => data.json())
      .then((res) => console.log(res, 'deleted'));
  }

  function createOrder() {
    const orderDetails = {
      userName: uId,
      _id: small_id,
      orderItem: cartItem,
      orderDateTime: Date().toLocaleString(),
    };
    fetch(`${API}/user/orders`, {
      method: 'POST',
      body: JSON.stringify(orderDetails),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    })
      .then((data) => data.json())
      .then((d) => console.log('order successfully created', d));
  }

  const totalAmt = cartItem.reduce((total, item) => total + item.qty * item.price, 0).toString();

  return (
    <div className="paymentGW">
      <GooglePayButton
        environment="TEST"
        buttonType="pay"
        buttonColor="black"
        buttonSizeMode="fill"
        style={{ width: '100%', height: 52 }}
        paymentRequest={{
          apiVersion: 2,
          apiVersionMinor: 0,
          allowedPaymentMethods: [
            {
              type: 'CARD',
              parameters: {
                allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
                allowedCardNetworks: ['MASTERCARD', 'VISA'],
              },
              tokenizationSpecification: {
                type: 'PAYMENT_GATEWAY',
                parameters: {
                  gateway: 'example',
                  gatewayMerchantId: 'exampleGatewayMerchantId',
                },
              },
            },
          ],
          merchantInfo: {
            merchantId: '12345678901234567890',
            merchantName: 'Demo Merchant',
          },
          transactionInfo: {
            totalPriceStatus: 'FINAL',
            totalPriceLabel: 'Total',
            totalPrice: totalAmt,
            currencyCode: 'INR',
            countryCode: 'IN',
          },
          callbackIntents: ['PAYMENT_AUTHORIZATION'],
        }}
        onLoadPaymentData={(paymentRequest) => {
          console.log('load payment data', paymentRequest);
        }}
        onPaymentAuthorized={(paymentData) => {
          createOrder();
          deleteCart();
          const total = Number(totalAmt);
          cart.clear();
          navigate('/orderconfirmation', { state: { orderId: small_id, total } });
          console.log('Payment Authorised Success', paymentData);
          return { transactionState: 'SUCCESS' };
        }}
      />
    </div>
  );
}
