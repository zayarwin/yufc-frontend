"use client";

import { useState, useEffect } from 'react';
import { Barbell, Users } from '@phosphor-icons/react';
import { useStaff } from '../../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, StaffCardControls, AddButton } from '../../components/StaffUI';

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULTS = [
  { id: 'default-1', title: 'Youth Academy U-12', schedule: 'Mon & Wed, 4 PM - 6 PM', coach: 'Myo Min Tun', fee: '50,000 MMK / Month' },
  { id: 'default-2', title: 'Youth Academy U-16', schedule: 'Tue & Thu, 4 PM - 6 PM', coach: 'Kyi Lwin', fee: '60,000 MMK / Month' },
  { id: 'default-3', title: 'Adult Amateur Futsal', schedule: 'Saturday, 8 AM - 10 AM', coach: 'Guest Coaches', fee: '80,000 MMK / Month' },
];

const emptyForm = { title: '', schedule: '', coach: '', fee: '' };

export default function TrainingPage() {
  const { isStaff } = useStaff();
  const [classes, setClasses] = useState(DEFAULTS);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetch(`${API}/training`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setClasses(data); })
      .catch(() => {});
  }, []);

  const f = (key) => (val) => setForm(prev => ({ ...prev, [key]: val }));

  const openAdd = () => { setForm(emptyForm); setModal({ mode: 'add' }); };
  const openEdit = (c) => { setForm({ title: c.title, schedule: c.schedule, coach: c.coach, fee: c.fee }); setModal({ mode: 'edit', id: c.id }); };

  const handleSave = async () => {
    const isDefault = modal.mode === 'edit' && String(modal.id).startsWith('d');
    if (modal.mode === 'add' || isDefault) {
      const res = await fetch(`${API}/training`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const created = await res.json();
      setClasses(prev => isDefault ? prev.map(c => c.id === modal.id ? created : c) : [...prev, created]);
    } else {
      const res = await fetch(`${API}/training/${modal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const updated = await res.json();
      setClasses(prev => prev.map(c => c.id === modal.id ? updated : c));
    }
    setModal(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this class?')) return;
    await fetch(`${API}/training/${id}`, { method: 'DELETE' });
    setClasses(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">Training & <span className="text-gradient">Academy</span></h1>
          <p className="page-subtitle">Join the prestigious YUFC academy and train like a pro.</p>
        </div>
        {isStaff && <AddButton onClick={openAdd} label="Add Class" />}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {classes.map((cls) => (
          <div key={cls.id} className="card-glass" style={{ padding: '2.5rem', borderTop: '4px solid var(--yufc-green)' }}>
            <Barbell size={48} color="var(--yufc-teal)" weight="duotone" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1rem' }}>{cls.title}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
              <p><strong>Schedule:</strong> {cls.schedule}</p>
              <p><strong>Coach:</strong> {cls.coach}</p>
              <p style={{ color: 'var(--yufc-teal)', fontWeight: 'bold', fontSize: '1.25rem', marginTop: '0.5rem' }}>{cls.fee}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ justifyContent: 'center' }}>
                Enroll Now <Users weight="bold" />
              </button>
              {isStaff && <StaffCardControls onEdit={() => openEdit(cls)} onDelete={() => handleDelete(cls.id)} />}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <ModalWrapper title={modal.mode === 'add' ? 'Add Training Class' : 'Edit Training Class'} onClose={() => setModal(null)} onSave={handleSave}>
          <FormField label="Class Title"><TextInput value={form.title} onChange={f('title')} placeholder="e.g. Youth Academy U-12" /></FormField>
          <FormField label="Schedule"><TextInput value={form.schedule} onChange={f('schedule')} placeholder="e.g. Mon & Wed, 4 PM - 6 PM" /></FormField>
          <FormField label="Coach"><TextInput value={form.coach} onChange={f('coach')} placeholder="Coach name" /></FormField>
          <FormField label="Fee"><TextInput value={form.fee} onChange={f('fee')} placeholder="e.g. 50,000 MMK / Month" /></FormField>
        </ModalWrapper>
      )}
    </div>
  );
}

