import * as React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Skeleton from '@mui/material/Skeleton';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { API } from '../global';
import { useApp } from '../context/AppContext';

const emptyAddress = { name: '', line1: '', line2: '', line3: '', pin: '' };
const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

export default function Address({ parentCallback }) {
  const { uId, notify } = useApp();
  const [form, setForm] = useState(emptyAddress);
  const [addressExist, setAddressExist] = useState(false);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // Tell the parent (checkout) whether a delivery address is on file.
  useEffect(() => {
    parentCallback?.(addressExist);
  }, [addressExist, parentCallback]);

  useEffect(() => {
    if (!uId) return;
    axios
      .get(`${API}/user/${uId}_address`)
      .then((res) => {
        const a = res.data?.address;
        if (a) {
          setForm({ ...emptyAddress, ...a });
          setAddressExist(true);
        } else {
          setEditing(true);
        }
      })
      .catch((err) => {
        console.log(err);
        setEditing(true);
      })
      .finally(() => setLoading(false));
  }, [uId]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter a name';
    if (!form.line1.trim()) e.line1 = 'Please enter your street address';
    if (!/^\d{6}$/.test(form.pin.trim())) e.pin = 'Enter a 6-digit PIN code';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = () => {
    if (!validate()) return;
    const addrObj = { _id: `${uId}_address`, address: form };
    const request = addressExist
      ? fetch(`${API}/user/${uId}_address`, { method: 'PUT', body: JSON.stringify(addrObj), headers: jsonHeaders })
      : fetch(`${API}/user/address`, { method: 'POST', body: JSON.stringify(addrObj), headers: jsonHeaders });
    request
      .then((res) => res.json())
      .then(() => notify('Address saved', 'success'))
      .catch(() => notify('Could not save address. Please try again.', 'error'));
    setAddressExist(true);
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="address-card">
        <Skeleton variant="text" width="40%" height={28} />
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="60%" />
      </div>
    );
  }

  if (addressExist && !editing) {
    return (
      <div className="address-card saved">
        <LocationOnRoundedIcon className="address-icon" />
        <div className="address-text">
          <strong>{form.name}</strong>
          <span>{[form.line1, form.line2, form.line3].filter(Boolean).join(', ')}</span>
          <span>PIN {form.pin}</span>
        </div>
        <Button size="small" startIcon={<EditRoundedIcon />} onClick={() => setEditing(true)}>
          Edit
        </Button>
      </div>
    );
  }

  return (
    <form
      className="address-form"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      noValidate
    >
      <div className="form-grid">
        <TextField label="Full name" value={form.name} onChange={set('name')} error={!!errors.name} helperText={errors.name} autoComplete="name" className="span-2" />
        <TextField label="House / flat / street" value={form.line1} onChange={set('line1')} error={!!errors.line1} helperText={errors.line1} autoComplete="address-line1" className="span-2" />
        <TextField label="Area / locality" value={form.line2} onChange={set('line2')} autoComplete="address-line2" />
        <TextField label="City" value={form.line3} onChange={set('line3')} autoComplete="address-level2" />
        <TextField
          label="PIN code"
          value={form.pin}
          onChange={set('pin')}
          error={!!errors.pin}
          helperText={errors.pin}
          inputProps={{ inputMode: 'numeric', maxLength: 6 }}
          autoComplete="postal-code"
        />
      </div>
      <div className="form-actions">
        {addressExist && (
          <Button variant="text" onClick={() => setEditing(false)}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="contained">
          {addressExist ? 'Save changes' : 'Save address'}
        </Button>
      </div>
    </form>
  );
}
