import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import { API } from '../global';
import { useApp } from '../context/AppContext';

function UpdateUserMobile() {
  const { uId, notify } = useApp();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  function userUpdate(e) {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone)) {
      setError('Enter a 10-digit mobile number');
      return;
    }
    setError('');
    fetch(`${API}/user/update-phone/${uId}`, {
      method: 'PUT',
      body: JSON.stringify({ phoneNumber: phone }),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    })
      .then((res) => {
        if (res.ok) notify('Phone number updated', 'success');
        else notify('Could not update phone number', 'error');
      })
      .catch(() => notify('Network error. Please try again.', 'error'));
  }

  return (
    <form className="stack-form" onSubmit={userUpdate} noValidate>
      <div>
        <h2 className="card-title">Update phone number</h2>
        <p className="muted">We use this for OTPs and delivery updates.</p>
      </div>
      <TextField
        label="Mobile number"
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
        inputProps={{ inputMode: 'numeric' }}
        InputProps={{ startAdornment: <InputAdornment position="start">+91</InputAdornment> }}
        error={Boolean(error)}
        helperText={error || ' '}
      />
      <Button type="submit" variant="contained" size="large">
        Update
      </Button>
    </form>
  );
}

export default UpdateUserMobile;
