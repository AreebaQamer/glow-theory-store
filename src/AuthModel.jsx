
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight, Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react';
import './AuthModal.css';

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const password = data.get('password');

    if (mode === 'signup') {
      if (password !== data.get('confirmPassword')) {
        setMessage('Your passwords do not match.');
        return;
      }
    }

    if (mode === 'forgot') {
      setMessage('Password reset is a demo feature. No email was sent.');
      return;
    }

    setMessage(
      mode === 'login'
        ? 'Login form submitted. Connect a backend to authenticate.'
        : 'Signup form submitted. Connect a backend to create your account.'
    );
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMessage('');
    setShowPassword(false);
  };

  const heading = {
    login: 'Welcome back.',
    signup: 'Join the ritual.',
    forgot: 'Reset your password.',
  };

  const description = {
    login: 'Your skincare ritual is waiting for you.',
    signup: 'Create an account and make self-care a little more personal.',
    forgot: 'Enter your email and we’ll help you reset your password.',
  };

  return (
    <AnimatePresence>
      <motion.div
        className="auth-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          className="auth-modal"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-heading"
        >
          <button
            className="auth-close"
            onClick={onClose}
            aria-label="Close account form"
            type="button"
          >
            <X size={20} />
          </button>

          <div className="auth-brand">
            <span className="auth-brand-icon">
              <UserRound size={23} strokeWidth={1.3} />
            </span>
            <span>SHINGHAR</span>
            <small>SKINCARE, ELEVATED.</small>
          </div>

          <div className="auth-heading">
            <p className="auth-eyebrow">
              {mode === 'login' ? 'YOUR ACCOUNT' :
                mode === 'signup' ? 'BECOME A MEMBER' : 'ACCOUNT RECOVERY'}
            </p>

            <h2 id="auth-heading">{heading[mode]}</h2>
            <p>{description[mode]}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <div className="auth-field">
                <label htmlFor="auth-name">FULL NAME</label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">EMAIL ADDRESS</label>
              <input
                id="auth-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            {mode !== 'forgot' && (
              <div className="auth-field">
                <div className="auth-label-row">
                  <label htmlFor="auth-password">PASSWORD</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      className="auth-text-link"
                      onClick={() => switchMode('forgot')}
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="auth-password-wrap">
                  <LockKeyhole size={16} />
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div className="auth-field">
                <label htmlFor="auth-confirm">CONFIRM PASSWORD</label>
                <input
                  id="auth-confirm"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>
            )}

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <button className="auth-submit" type="submit">
              {mode === 'login' ? 'SIGN IN' :
                mode === 'signup' ? 'CREATE ACCOUNT' : 'RESET PASSWORD'}
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-switch">
            {mode === 'login' && (
              <>
                New to SHINGHAR?
                <button onClick={() => switchMode('signup')} type="button">
                  Create an account
                </button>
              </>
            )}

            {mode === 'signup' && (
              <>
                Already have an account?
                <button onClick={() => switchMode('login')} type="button">
                  Sign in
                </button>
              </>
            )}

            {mode === 'forgot' && (
              <button onClick={() => switchMode('login')} type="button">
                Back to sign in
              </button>
            )}
          </div>

          <div className="auth-footer">
            A LITTLE CARE GOES A LONG WAY.
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
