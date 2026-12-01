import * as React from 'react';
import { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Collapse from '@mui/material/Collapse';
import InputAdornment from '@mui/material/InputAdornment';
import useMediaQuery from '@mui/material/useMediaQuery';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import OtpInput from 'react-otp-input';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import firebase from './firebase';
import { API } from '../global';
import { useApp } from '../context/AppContext';
import sweets from '../sweets.png';

const loginFormValidationSchema = yup.object({
  uName: yup.string().required('Please enter your username'),
  password: yup.string().min(8, 'Password must be at least 8 characters').required('Please enter your password'),
});

const signUpFormValidationSchema = yup.object({
  phoneNumber: yup
    .string()
    .min(10, 'Mobile number must contain 10 digits')
    .max(10, 'Mobile number must contain 10 digits')
    .required('Please enter your mobile number'),
  password: yup.string().min(8, 'Password must be at least 8 characters').required('Please choose a password'),
  email: yup.string().email('Please enter a valid e-mail').required('Please enter a valid e-mail'),
  userName: yup.string().required('Please choose a username'),
});

const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

function PasswordField(props) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible((v) => !v)} edge="end">
              {visible ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
}

export default function Login() {
  const [tab, setTab] = useState('login');
  return (
    <div className="auth">
      <div className="auth-hero">
        <img src={sweets} alt="" />
        <div>
          <h2>{tab === 'login' ? 'Welcome back' : 'Create your account'}</h2>
          <p className="muted">
            {tab === 'login' ? 'Sign in to order your favourite desserts.' : 'Join us for fresh sweets and daily offers.'}
          </p>
        </div>
      </div>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="fullWidth" className="auth-tabs">
        <Tab value="login" label="Log in" />
        <Tab value="signup" label="Sign up" />
      </Tabs>
      {tab === 'login' ? <LoginForm /> : <SignUpForm onSignedUp={() => setTab('login')} />}
    </div>
  );
}

function SignUpForm({ onSignedUp }) {
  const { notify } = useApp();
  const { handleChange, handleBlur, handleSubmit, touched, values, errors, isSubmitting } = useFormik({
    initialValues: { phoneNumber: '', password: '', email: '', userName: '' },
    validationSchema: signUpFormValidationSchema,
    onSubmit: async (vals) => {
      try {
        const res = await fetch(`${API}/user/signup`, { method: 'POST', body: JSON.stringify(vals), headers: jsonHeaders });
        const d = await res.json().catch(() => ({}));
        if (res.status === 200) {
          notify(d.message || 'Account created — please log in', 'success');
          onSignedUp();
        } else {
          notify(d.message || 'Sign up failed', 'error');
        }
      } catch {
        notify('Network error. Please try again.', 'error');
      }
    },
  });

  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: Boolean(touched[name] && errors[name]),
    helperText: touched[name] && errors[name] ? errors[name] : ' ',
  });

  return (
    <form onSubmit={handleSubmit} className="auth-form" noValidate>
      <TextField label="Username" autoComplete="username" {...field('userName')} />
      <TextField label="Mobile number" inputProps={{ inputMode: 'tel', maxLength: 10 }} autoComplete="tel-national" {...field('phoneNumber')} />
      <TextField label="E-mail" type="email" autoComplete="email" {...field('email')} />
      <PasswordField label="Password" autoComplete="new-password" {...field('password')} />
      <Button type="submit" variant="contained" size="large" fullWidth disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  );
}

function LoginForm() {
  const { setUserId, notify, closeLogin } = useApp();
  const navigate = useNavigate();
  const [showFp, setShowFp] = useState(false);

  const { handleChange, handleBlur, handleSubmit, touched, values, errors, isSubmitting } = useFormik({
    initialValues: { uName: '', password: '' },
    validationSchema: loginFormValidationSchema,
    onSubmit: async (vals) => {
      try {
        const res = await fetch(`${API}/user/login`, { method: 'POST', body: JSON.stringify(vals), headers: jsonHeaders });
        const v = await res.json().catch(() => ({}));
        if (res.status === 200) {
          // Set the cookie before updating state so the session check picks it up.
          document.cookie = 'token=' + v.token + ';path=/';
          setUserId(v.user);
          notify(v.message || 'Logged in', 'success');
          closeLogin();
          navigate('/menu');
        } else {
          notify(v.message || 'Invalid username or password', 'error');
        }
      } catch {
        notify('Network error. Please try again.', 'error');
      }
    },
  });

  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: Boolean(touched[name] && errors[name]),
    helperText: touched[name] && errors[name] ? errors[name] : ' ',
  });

  return (
    <form onSubmit={handleSubmit} className="auth-form" noValidate>
      <TextField label="Username" autoComplete="username" {...field('uName')} />
      <PasswordField label="Password" autoComplete="current-password" {...field('password')} />
      <div className="auth-row">
        <Button variant="text" size="small" onClick={() => setShowFp(true)}>
          Forgot password?
        </Button>
      </div>
      <Button type="submit" variant="contained" size="large" fullWidth disabled={isSubmitting}>
        {isSubmitting ? 'Logging in…' : 'Log in'}
      </Button>
      <p className="fine-print">By continuing, you agree to our Terms &amp; Conditions and Privacy Policy.</p>
      <ForgotPasswordDialog open={showFp} onClose={() => setShowFp(false)} />
    </form>
  );
}

function ForgotPasswordDialog({ open, onClose }) {
  const fullScreen = useMediaQuery('(max-width:600px)');
  return (
    <Dialog open={open} onClose={onClose} fullScreen={fullScreen} fullWidth maxWidth="xs">
      <DialogTitle className="dialog-title">
        Forgot password?
        <IconButton aria-label="Close" onClick={onClose}>
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>{open && <ForgotPassword onDone={onClose} />}</DialogContent>
    </Dialog>
  );
}

function ForgotPassword({ onDone }) {
  const { notify } = useApp();
  const [mobile, setMobile] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(
    () => () => {
      // Free the invisible reCAPTCHA when the dialog closes so it can be re-created next time.
      window.recaptchaVerifier?.clear?.();
      window.recaptchaVerifier = undefined;
    },
    []
  );

  const configureCaptcha = () => {
    if (window.recaptchaVerifier) return;
    window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('sign-in-button', {
      size: 'invisible',
      callback: () => console.log('Recaptcha Verified'),
      defaultCountry: 'IN',
    });
  };

  const onSignInSubmit = (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(mobile)) {
      notify('Enter your 10-digit mobile number', 'warning');
      return;
    }
    configureCaptcha();
    const phoneNumber = '+91' + mobile;
    firebase
      .auth()
      .signInWithPhoneNumber(phoneNumber, window.recaptchaVerifier)
      .then((confirmationResult) => {
        window.confirmationResult = confirmationResult;
        notify('OTP sent to your mobile number', 'success');
      })
      .catch((error) => {
        console.log('SMS not sent', error);
        notify('Could not send OTP. Please try again.', 'error');
      });
    setSent(true);
  };

  return (
    <form className="auth-form" onSubmit={onSignInSubmit}>
      <div id="sign-in-button" />
      <p className="muted">We’ll send a one-time password to your registered mobile number.</p>
      <TextField
        label="Mobile number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
        inputProps={{ inputMode: 'numeric' }}
        InputProps={{ startAdornment: <InputAdornment position="start">+91</InputAdornment> }}
        required
      />
      <Button type="submit" variant={sent ? 'outlined' : 'contained'} size="large" fullWidth>
        {sent ? 'Resend OTP' : 'Send OTP'}
      </Button>
      <Collapse in={sent}>
        <OtpField onDone={onDone} />
      </Collapse>
    </form>
  );
}

function OtpField({ onDone }) {
  const { closeLogin } = useApp();
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');
  const [failed, setFailed] = useState(false);

  const otpSubmit = () => {
    if (!window.confirmationResult) {
      setFailed(true);
      return;
    }
    window.confirmationResult
      .confirm(otp)
      .then(() => {
        setFailed(false);
        onDone();
        closeLogin();
        navigate('/resetpwd');
      })
      .catch((error) => {
        console.log(error);
        setFailed(true);
      });
  };

  return (
    <div className="otp-block">
      <p className="muted small">Enter the 6-digit code sent to your phone</p>
      <OtpInput
        value={otp}
        onChange={setOtp}
        numInputs={6}
        isInputNum
        shouldAutoFocus
        containerStyle="otp-boxes"
        inputStyle="otp-input"
        focusStyle="otp-input-focus"
        hasErrored={failed}
        errorStyle="otp-input-error"
      />
      {failed && <p className="error-text">That code didn’t work. Please check and try again.</p>}
      <Button variant="contained" size="large" fullWidth onClick={otpSubmit} disabled={otp.length < 6}>
        Verify OTP
      </Button>
    </div>
  );
}
