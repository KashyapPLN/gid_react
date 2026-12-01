import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { API } from '../global';
import { useApp } from '../context/AppContext';

function ResetPassword({ embedded = false }) {
  const { notify } = useApp();
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [changedPwd, setChangedPwd] = useState('');
  const [confirmChangedPwd, setConfirmChangedPwd] = useState('');
  const [pwdErr, setPwdErr] = useState('');

  function changePassword(e) {
    e.preventDefault();
    if (!userName.trim()) return setPwdErr('Please enter your username');
    if (changedPwd.length < 8) return setPwdErr('Password must be at least 8 characters');
    if (changedPwd !== confirmChangedPwd) return setPwdErr('Passwords don’t match. Please try again.');
    setPwdErr('');
    fetch(`${API}/user/update-password/${userName}`, {
      method: 'PUT',
      body: JSON.stringify({ password: changedPwd }),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    })
      .then((res) => {
        if (res.ok) notify('Password updated', 'success');
        else notify('Could not update password', 'error');
      })
      .catch(() => notify('Network error. Please try again.', 'error'));
    navigate('/');
  }

  return (
    <form className={embedded ? 'stack-form' : 'surface-card pad-lg stack-form'} onSubmit={changePassword} noValidate>
      <div>
        <h2 className="card-title">Reset password</h2>
        <p className="muted">Choose a new password with at least 8 characters.</p>
      </div>
      <TextField label="Username" autoComplete="username" value={userName} onChange={(e) => setUserName(e.target.value)} />
      <TextField label="New password" type="password" autoComplete="new-password" value={changedPwd} onChange={(e) => setChangedPwd(e.target.value)} />
      <TextField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        value={confirmChangedPwd}
        onChange={(e) => setConfirmChangedPwd(e.target.value)}
        error={Boolean(pwdErr)}
        helperText={pwdErr || ' '}
      />
      <Button type="submit" variant="contained" size="large">
        Update password
      </Button>
    </form>
  );
}

export default ResetPassword;
