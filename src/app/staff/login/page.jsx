"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from '@phosphor-icons/react';
import { useStaff } from '../../../context/StaffAuthContext';

export default function StaffLoginPage() {
  const router = useRouter();
  const { login } = useStaff();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    background: '#f1f5f9',
    border: '1px solid #cbd5e1',
    borderRadius: '0.5rem',
    color: '#1a1a1a',
    fontSize: '1rem',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      router.push('/');
    } else {
      setError('Invalid username or password.');
      setPassword('');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
    }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <ShieldCheck size={48} color="var(--yufc-teal)" weight="fill" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Staff Login</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Sign in to unlock content editing across all pages.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
              style={inputStyle}
              autoFocus
              autoComplete="username"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              style={inputStyle}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p style={{ color: '#f87171', fontSize: '0.875rem', margin: 0 }}>{error}</p>
          )}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
          >
            <ShieldCheck weight="fill" size={18} /> Sign In
          </button>
        </form>

        <button
          onClick={() => router.back()}
          style={{
            marginTop: '1.5rem', width: '100%', background: 'none', border: 'none',
            color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.875rem',
          }}
        >
          ← Go back
        </button>
      </div>
    </div>
  );
}
