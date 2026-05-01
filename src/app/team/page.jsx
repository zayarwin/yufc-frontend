"use client";

import { useState, useEffect } from 'react';
import { User } from '@phosphor-icons/react';
import { useStaff } from '../../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, TextArea, StaffCardControls, AddButton, ImageUpload } from '../../components/StaffUI';

const squadGridStyle = `
  .squad-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.25rem; }
  @media (max-width: 1280px) { .squad-grid { grid-template-columns: repeat(4, 1fr); } }
  @media (max-width: 1000px) { .squad-grid { grid-template-columns: repeat(3, 1fr); } }
  @media (max-width: 680px)  { .squad-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 420px)  { .squad-grid { grid-template-columns: 1fr; } }
`;

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULTS = [
  { id: 'default-1', number: 75, name: 'San Set Naing', position: 'Goalkeeper', imageUrl: '' },
  { id: 'default-2', number: 4, name: 'David Htan (C)', position: 'Defender', imageUrl: '' },
  { id: 'default-3', number: 15, name: 'Asano Shuto', position: 'Defender', imageUrl: '' },
  { id: 'default-4', number: 5, name: 'Kyaw Zin Lwin', position: 'Defender', imageUrl: '' },
  { id: 'default-5', number: 77, name: 'Maung Maung Lwin', position: 'Midfielder', imageUrl: '' },
  { id: 'default-6', number: 8, name: 'Zaw Win Thein', position: 'Midfielder', imageUrl: '' },
  { id: 'default-7', number: 11, name: 'Oakkar Naing', position: 'Forward', imageUrl: '' },
  { id: 'default-8', number: 12, name: 'Blamo Weah', position: 'Forward', imageUrl: '' },
];

const emptyForm = { name: '', position: '', number: '', description: '', imageUrl: '' };

export default function TeamPage() {
  const { isStaff } = useStaff();
  const [squad, setSquad] = useState(DEFAULTS);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetch(`${API}/players`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setSquad(data); })
      .catch(() => {});
  }, []);

  const f = (key) => (val) => setForm(prev => ({ ...prev, [key]: val }));

  const openAdd = () => { setForm(emptyForm); setModal({ mode: 'add' }); };
  const openEdit = (p) => { setForm({ name: p.name, position: p.position, number: String(p.number), description: p.description || '', imageUrl: p.imageUrl || '' }); setModal({ mode: 'edit', id: p.id }); };

  const handleSave = async () => {
    const body = { ...form, number: parseInt(form.number) || 0 };
    const isDefault = modal.mode === 'edit' && String(modal.id).startsWith('d');
    if (modal.mode === 'add' || isDefault) {
      const res = await fetch(`${API}/players`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const created = await res.json();
      setSquad(prev => isDefault ? prev.map(p => p.id === modal.id ? created : p) : [...prev, created]);
    } else {
      const res = await fetch(`${API}/players/${modal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const updated = await res.json();
      setSquad(prev => prev.map(p => p.id === modal.id ? updated : p));
    }
    setModal(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this player?')) return;
    await fetch(`${API}/players/${id}`, { method: 'DELETE' });
    setSquad(prev => prev.filter(p => p.id !== id));
  };

  const positions = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];

  const grouped = positions.reduce((acc, pos) => {
    const group = squad.filter(p => p.position === pos);
    if (group.length > 0) acc.push({ label: pos + 's', players: group });
    return acc;
  }, []);

  // players with unrecognised positions
  const ungrouped = squad.filter(p => !positions.includes(p.position));
  if (ungrouped.length > 0) grouped.push({ label: 'Others', players: ungrouped });

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 2rem' }}>
      <style>{squadGridStyle}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">First <span className="text-gradient">Team</span></h1>
          <p className="page-subtitle">Meet the squad for the 2026/2027 season.</p>
        </div>
        {isStaff && <AddButton onClick={openAdd} label="Add Player" />}
      </div>

      {grouped.map(group => (
        <div key={group.label} style={{ marginTop: '3rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--yufc-teal)', marginBottom: '1.25rem', borderBottom: '2px solid var(--yufc-teal)', paddingBottom: '0.5rem', display: 'inline-block' }}>
            {group.label}
          </h2>
          <div className="squad-grid">
            {group.players.map((player) => (
              <div key={player.id} className="card-glass" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: '220px', backgroundColor: 'var(--yufc-darker)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: '1rem 1rem 0 0', position: 'relative' }}>
                  {player.imageUrl
                    ? <img src={player.imageUrl} alt={player.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <User size={90} weight="fill" color="rgba(28,179,155,0.15)" />}
                  <span style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', fontFamily: "'Outfit', sans-serif", fontSize: '1.75rem', fontWeight: '900', color: 'rgba(255,255,255,0.15)', lineHeight: 1 }}>{player.number}</span>
                </div>
                <div style={{ padding: '1rem', flex: 1 }}>
                  <h3 style={{ fontWeight: '700', fontSize: '1rem', lineHeight: '1.3' }}>{player.name}</h3>
                  <p style={{ color: 'var(--yufc-teal)', fontSize: '0.8rem', marginTop: '0.2rem', fontWeight: '600' }}>{player.position}</p>
                  {player.description && (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{player.description}</p>
                  )}
                  {isStaff && (
                    <div style={{ marginTop: '0.75rem' }}>
                      <StaffCardControls onEdit={() => openEdit(player)} onDelete={() => handleDelete(player.id)} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {squad.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          No players yet. {isStaff ? 'Click "Add Player" to get started.' : ''}
        </div>
      )}

      {modal && (
        <ModalWrapper title={modal.mode === 'add' ? 'Add Player' : 'Edit Player'} onClose={() => setModal(null)} onSave={handleSave}>
          <FormField label="Name"><TextInput value={form.name} onChange={f('name')} placeholder="Full name" /></FormField>
          <FormField label="Position"><TextInput value={form.position} onChange={f('position')} placeholder="e.g. Midfielder" /></FormField>
          <FormField label="Jersey Number"><TextInput value={form.number} onChange={f('number')} placeholder="e.g. 10" /></FormField>
          <FormField label="About / Description"><TextArea value={form.description} onChange={f('description')} placeholder="Player bio, nationality, career highlights…" rows={3} /></FormField>
          <FormField label="Photo"><ImageUpload value={form.imageUrl} onChange={f('imageUrl')} /></FormField>
        </ModalWrapper>
      )}
    </div>
  );
}

