"use client";

import { useState, useEffect } from 'react';
import { PlayCircle } from '@phosphor-icons/react';
import { useStaff } from '../../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, StaffCardControls, AddButton, ImageUpload } from '../../components/StaffUI';

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULTS = [
  { id: 'default-1', title: 'Highlights: YUFC vs Rivals FC', duration: '5:24', type: 'Highlights', videoUrl: '', thumbnailUrl: '' },
  { id: 'default-2', title: 'Inside Training: Pre-season Tour', duration: '12:05', type: 'Behind the Scenes', videoUrl: '', thumbnailUrl: '' },
  { id: 'default-3', title: 'Post-Match Interview: Head Coach', duration: '3:45', type: 'Interview', videoUrl: '', thumbnailUrl: '' },
];

const emptyForm = { title: '', duration: '', type: '', videoUrl: '', thumbnailUrl: '' };

export default function TvPage() {
  const { isStaff } = useStaff();
  const [videos, setVideos] = useState(DEFAULTS);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetch(`${API}/videos`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setVideos(data); })
      .catch(() => {});
  }, []);

  const f = (key) => (val) => setForm(prev => ({ ...prev, [key]: val }));

  const openAdd = () => { setForm(emptyForm); setModal({ mode: 'add' }); };
  const openEdit = (v) => { setForm({ title: v.title, duration: v.duration, type: v.type, videoUrl: v.videoUrl || '', thumbnailUrl: v.thumbnailUrl || '' }); setModal({ mode: 'edit', id: v.id }); };

  const handleSave = async () => {
    const isDefault = modal.mode === 'edit' && String(modal.id).startsWith('d');
    if (modal.mode === 'add' || isDefault) {
      const res = await fetch(`${API}/videos`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const created = await res.json();
      setVideos(prev => isDefault ? prev.map(v => v.id === modal.id ? created : v) : [...prev, created]);
    } else {
      const res = await fetch(`${API}/videos/${modal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const updated = await res.json();
      setVideos(prev => prev.map(v => v.id === modal.id ? updated : v));
    }
    setModal(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this video?')) return;
    await fetch(`${API}/videos/${id}`, { method: 'DELETE' });
    setVideos(prev => prev.filter(v => v.id !== id));
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">YUFC <span className="text-gradient">TV</span></h1>
          <p className="page-subtitle">Exclusive videos, highlights, and behind the scenes footage.</p>
        </div>
        {isStaff && <AddButton onClick={openAdd} label="Add Video" />}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', marginTop: '2rem' }}>
        {videos.map(video => (
          <div key={video.id} className="card-glass" style={{ display: 'flex', flexWrap: 'wrap', cursor: 'pointer', position: 'relative' }}>
            <div style={{ flex: '1 1 300px', height: '250px', background: 'var(--yufc-darker)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
              {video.thumbnailUrl
                ? <img src={video.thumbnailUrl} alt={video.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <PlayCircle size={64} weight="fill" color="var(--yufc-teal)" />}
            </div>
            <div style={{ flex: '2 1 400px', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ color: 'var(--yufc-green)', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{video.type}</span>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', lineHeight: '1.2' }}>{video.title}</h3>
              <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Duration: {video.duration}
              </p>
              {video.videoUrl && (
                <a href={video.videoUrl} target="_blank" rel="noreferrer" className="btn-outline" style={{ marginTop: '1rem', alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <PlayCircle weight="fill" size={20} /> Watch Now
                </a>
              )}
              {isStaff && (
                <div style={{ marginTop: '1rem' }}>
                  <StaffCardControls onEdit={() => openEdit(video)} onDelete={() => handleDelete(video.id)} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <ModalWrapper title={modal.mode === 'add' ? 'Add Video' : 'Edit Video'} onClose={() => setModal(null)} onSave={handleSave}>
          <FormField label="Title"><TextInput value={form.title} onChange={f('title')} placeholder="Video title" /></FormField>
          <FormField label="Category / Type"><TextInput value={form.type} onChange={f('type')} placeholder="e.g. Highlights, Interview" /></FormField>
          <FormField label="Duration"><TextInput value={form.duration} onChange={f('duration')} placeholder="e.g. 5:24" /></FormField>
          <FormField label="Video URL (YouTube / direct link)"><TextInput value={form.videoUrl} onChange={f('videoUrl')} placeholder="https://..." /></FormField>
          <FormField label="Thumbnail Image"><ImageUpload value={form.thumbnailUrl} onChange={f('thumbnailUrl')} /></FormField>
        </ModalWrapper>
      )}
    </div>
  );
}

