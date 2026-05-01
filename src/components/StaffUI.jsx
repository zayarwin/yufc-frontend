"use client";

import { useState, useRef } from 'react';
export default function ModalWrapper({ title, onClose, onSave, saveLabel = 'Save', children }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.85)',
      zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
    }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: '560px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{title}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {children}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button className="btn-primary" onClick={onSave} style={{ flex: 1, justifyContent: 'center' }}>{saveLabel}</button>
          <button className="btn-outline" onClick={onClose} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export function FormField({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  background: '#f1f5f9',
  border: '1px solid #cbd5e1',
  borderRadius: '0.5rem',
  padding: '0.7rem 1rem',
  color: '#1a1a1a',
  fontSize: '1rem',
  width: '100%',
  outline: 'none',
  boxSizing: 'border-box',
};

export function TextInput({ value, onChange, placeholder, type = 'text' }) {
  return <input type={type} style={inputStyle} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />;
}

export function TextArea({ value, onChange, placeholder, rows = 4 }) {
  return <textarea style={{ ...inputStyle, resize: 'vertical' }} rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />;
}

export function StaffCardControls({ onEdit, onDelete }) {
  return (
    <div style={{ display: 'flex', gap: '0.4rem' }}>
      <button
        onClick={onEdit}
        title="Edit"
        style={{
          background: 'rgba(72,199,142,0.15)', border: '1px solid var(--yufc-teal)',
          borderRadius: '0.4rem', color: 'var(--yufc-teal)', cursor: 'pointer',
          padding: '0.3rem 0.6rem', fontSize: '0.875rem', fontWeight: 'bold',
        }}>✏️</button>
      <button
        onClick={onDelete}
        title="Delete"
        style={{
          background: 'rgba(220,53,69,0.15)', border: '1px solid #dc3545',
          borderRadius: '0.4rem', color: '#dc3545', cursor: 'pointer',
          padding: '0.3rem 0.6rem', fontSize: '0.875rem', fontWeight: 'bold',
        }}>🗑️</button>
    </div>
  );
}

export function AddButton({ onClick, label = 'Add New' }) {
  return (
    <button
      onClick={onClick}
      className="btn-primary"
      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
    >
      <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>+</span> {label}
    </button>
  );
}

export function ImageUpload({ value, onChange }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const upload = async (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/upload`, {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      onChange(data.url);
    } catch (e) {
      console.error('Upload failed', e);
    }
    setUploading(false);
  };

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); upload(e.dataTransfer.files[0]); }}
      onClick={() => inputRef.current?.click()}
      style={{
        border: `2px dashed ${dragging ? 'var(--yufc-teal)' : 'rgba(255,255,255,0.2)'}`,
        borderRadius: '0.5rem',
        padding: '1rem',
        cursor: 'pointer',
        textAlign: 'center',
        background: dragging ? 'rgba(72,199,142,0.08)' : 'rgba(255,255,255,0.02)',
        transition: 'border-color 0.2s, background 0.2s',
        position: 'relative',
        minHeight: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={e => upload(e.target.files[0])}
      />
      {value ? (
        <div style={{ width: '100%' }}>
          <img
            src={value}
            alt="preview"
            style={{ maxHeight: '150px', maxWidth: '100%', borderRadius: '0.4rem', objectFit: 'cover', display: 'block', margin: '0 auto' }}
          />
          <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '0.5rem' }}>Click or drag to replace</p>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: '2rem', margin: '0 0 0.25rem' }}>📷</p>
          <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Click or drag &amp; drop to upload</p>
        </div>
      )}
      {uploading && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: '0.45rem',
        }}>
          <span style={{ color: 'var(--yufc-teal)', fontWeight: 'bold' }}>Uploading…</span>
        </div>
      )}
    </div>
  );
}
