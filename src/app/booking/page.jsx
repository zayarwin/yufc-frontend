"use client";

import { useState } from 'react';
import { CalendarCheck, QrCode, CheckCircle } from '@phosphor-icons/react';

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ sport: 'Futsal Court 1', datetime: '', email: '' });
  const [txId, setTxId] = useState('');

  const proceedToPayment = () => {
    if (!form.email || !form.datetime) return alert('Please fill all fields');
    setTxId('TXN-' + Math.floor(Math.random() * 1000000));
    setStep(2);
  };

  const confirmPayment = () => {
    setTimeout(() => {
      setStep(3);
    }, 800);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '800px' }}>
      <h1 className="page-title">YUSC <span className="text-gradient">Sports Ground</span></h1>
      <p className="page-subtitle">Book top-tier facilities for Futsal, Basketball, and more.</p>

      <div className="card-glass" style={{ padding: '3rem' }}>
        {step === 1 && (
          <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Select Sport</label>
                <select 
                  value={form.sport}
                  onChange={e => setForm({...form, sport: e.target.value})}
                  style={{ width: '100%', padding: '1rem', background: 'var(--yufc-card)', border: '1px solid var(--yufc-darker)', borderRadius: '0.5rem', color: 'var(--text-primary)', outline: 'none' }}
                >
                  <option>Futsal Court 1</option>
                  <option>Basketball Court</option>
                  <option>Badminton</option>
                  <option>Tennis Court</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Date & Time</label>
                <input 
                  type="datetime-local" 
                  value={form.datetime}
                  onChange={e => setForm({...form, datetime: e.target.value})}
                  style={{ width: '100%', padding: '1rem', background: 'var(--yufc-card)', border: '1px solid var(--yufc-darker)', borderRadius: '0.5rem', color: 'var(--text-primary)', outline: 'none' }} 
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Email Address</label>
                <input 
                  type="email" 
                  placeholder="fan@gmail.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  style={{ width: '100%', padding: '1rem', background: 'var(--yufc-card)', border: '1px solid var(--yufc-darker)', borderRadius: '0.5rem', color: 'var(--text-primary)', outline: 'none' }} 
                />
              </div>
            </div>
            <button onClick={proceedToPayment} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.25rem' }}>
              Proceed to Payment <CalendarCheck weight="bold" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in" style={{ textAlign: 'center' }}>
            <div style={{ background: 'white', padding: '1rem', display: 'inline-block', borderRadius: '1rem', marginBottom: '1.5rem' }}>
              {/* Mock QR generator */}
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=KBZPay_Mock_12345" alt="KBZPay QR" style={{ width: '200px', height: '200px' }} />
            </div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Scan to Pay via KBZPay</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Amount: 30,000 MMK<br/>Ref: {txId}</p>
            
            <button onClick={confirmPayment} className="btn-primary">
              I have completed the payment <QrCode weight="bold" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '2rem 0' }}>
            <CheckCircle size={80} color="var(--yufc-teal)" weight="fill" style={{ margin: '0 auto 1.5rem auto' }} />
            <h3 style={{ fontSize: '2.5rem', fontWeight: '900', fontFamily: 'Outfit, sans-serif', color: 'var(--yufc-green)', marginBottom: '1rem' }}>Booking Confirmed!</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Your reservation for {form.sport} is complete. Check your email for the PDF invoice and entry QR code.</p>
            <button onClick={() => setStep(1)} className="btn-outline">
              Book Another Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
