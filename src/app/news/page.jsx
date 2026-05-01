"use client";

import { useState, useEffect } from 'react';
import { Newspaper } from '@phosphor-icons/react';
import { useStaff } from '../../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, TextArea, StaffCardControls, AddButton, ImageUpload } from '../../components/StaffUI';

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULTS = [
  { id: 'default-1', title: 'YUFC Secures Thrilling 3-2 Victory in Derby', date: 'Oct 24, 2026', category: 'Match Report', content: '', imageUrl: '' },
  { id: 'default-2', title: 'Academy Starlet Signs Professional Contract', date: 'Oct 21, 2026', category: 'Academy', content: '', imageUrl: '' },
  { id: 'default-3', title: 'Injury Update: Captain David Htan', date: 'Oct 18, 2026', category: 'First Team', content: '', imageUrl: '' },
  { id: 'default-4', title: 'New Training Facilities Unveiled at YUSC', date: 'Oct 12, 2026', category: 'Club News', content: '', imageUrl: '' },
];

const emptyForm = { title: '', content: '', imageUrl: '', date: '', category: '' };

export default function NewsPage() {
  const { isStaff } = useStaff();
  const [items, setItems] = useState(DEFAULTS);
  const [modal, setModal] = useState(null); // null | { mode: 'add'|'edit', data }
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetch(`${API}/news`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setItems(data); })
      .catch(() => {});
  }, []);

  const f = (key) => (val) => setForm(prev => ({ ...prev, [key]: val }));

  const openAdd = () => { setForm(emptyForm); setModal({ mode: 'add' }); };
  const openEdit = (item) => { setForm({ title: item.title, content: item.content || '', imageUrl: item.imageUrl || '', date: item.date, category: item.category }); setModal({ mode: 'edit', id: item.id }); };

  const handleSave = async () => {
    const isDefault = modal.mode === 'edit' && String(modal.id).startsWith('d');
    if (modal.mode === 'add' || isDefault) {
      const res = await fetch(`${API}/news`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const created = await res.json();
      setItems(prev => isDefault ? prev.map(i => i.id === modal.id ? created : i) : [...prev, created]);
    } else {
      const res = await fetch(`${API}/news/${modal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const updated = await res.json();
      setItems(prev => prev.map(i => i.id === modal.id ? updated : i));
    }
    setModal(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this article?')) return;
    await fetch(`${API}/news/${id}`, { method: 'DELETE' });
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">Latest <span className="text-gradient">News</span></h1>
          <p className="page-subtitle">Stay up to date with the Lions of Yangon.</p>
        </div>
        {isStaff && <AddButton onClick={openAdd} label="Add Article" />}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {items.map(item => (
          <div key={item.id} className="card-glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
            {item.imageUrl && (
              <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '0.5rem' }} />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--yufc-teal)', fontWeight: 'bold', fontSize: '0.875rem', textTransform: 'uppercase' }}>{item.category}</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{item.date}</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', lineHeight: '1.4' }}>{item.title}</h3>
            {item.content && <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{item.content}</p>}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <button className="btn-outline" style={{ alignSelf: 'flex-start' }}>Read More <Newspaper weight="bold" style={{ marginLeft: '8px' }} /></button>
              {isStaff && <StaffCardControls onEdit={() => openEdit(item)} onDelete={() => handleDelete(item.id)} />}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <ModalWrapper title={modal.mode === 'add' ? 'Add Article' : 'Edit Article'} onClose={() => setModal(null)} onSave={handleSave}>
          <FormField label="Title"><TextInput value={form.title} onChange={f('title')} placeholder="Article headline" /></FormField>
          <FormField label="Category"><TextInput value={form.category} onChange={f('category')} placeholder="e.g. Match Report" /></FormField>
          <FormField label="Date"><TextInput value={form.date} onChange={f('date')} placeholder="e.g. Oct 24, 2026" /></FormField>
          <FormField label="Image"><ImageUpload value={form.imageUrl} onChange={f('imageUrl')} /></FormField>
          <FormField label="Content"><TextArea value={form.content} onChange={f('content')} placeholder="Article body text..." rows={5} /></FormField>
        </ModalWrapper>
      )}
    </div>
  );
}

