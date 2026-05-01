"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Footer.module.css';
import { useStaff } from '../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, ImageUpload } from './StaffUI';

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULT_SPONSORS = [
  { id: 'd1', name: 'FNI',              role: 'Official Partner',         category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 1 },
  { id: 'd2', name: 'Glory Sport',       role: 'Official Sport Partner',   category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 2 },
  { id: 'd3', name: 'Aureum Palace',     role: 'Hotel Partner',            category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 3 },
  { id: 'd4', name: 'Myanmar Max Water', role: 'Official Beverage',        category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 4 },
  { id: 'd5', name: 'FM Bagan',          role: 'Official Telecom',         category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 5 },
  { id: 'd6', name: 'Hlawga Park',       role: 'Official Leisure Partner', category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 6 },
  { id: 'd7', name: '1XBET',             role: 'Official Betting Partner', category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: 7 },
];

const emptyForm = { name: '', role: '', category: 'OFFICIAL PARTNERS', logoUrl: '', websiteUrl: '', displayOrder: '' };

export default function Footer() {
  const { isStaff } = useStaff();

  const [sponsors, setSponsors] = useState(DEFAULT_SPONSORS);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    fetch(`${API}/sponsors`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setSponsors(data); })
      .catch(() => {});
  }, []);

  const f = (key) => (val) => setForm(prev => ({ ...prev, [key]: val }));

  const openAdd = () => { setForm(emptyForm); setModal({ mode: 'add' }); };
  const openEdit = (s) => {
    setForm({ name: s.name, role: s.role || '', category: s.category || 'OFFICIAL PARTNERS', logoUrl: s.logoUrl || '', websiteUrl: s.websiteUrl || '', displayOrder: s.displayOrder ?? '' });
    setModal({ mode: 'edit', id: s.id });
  };

  const handleSave = async () => {
    const body = { ...form, displayOrder: form.displayOrder !== '' ? Number(form.displayOrder) : null };
    const isDefault = modal.mode === 'edit' && String(modal.id).startsWith('d');
    if (modal.mode === 'add' || isDefault) {
      const res = await fetch(`${API}/sponsors`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const created = await res.json();
      setSponsors(prev => isDefault ? prev.map(s => s.id === modal.id ? created : s) : [...prev, created]);
    } else {
      const res = await fetch(`${API}/sponsors/${modal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const updated = await res.json();
      setSponsors(prev => prev.map(s => s.id === modal.id ? updated : s));
    }
    setModal(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this sponsor?')) return;
    await fetch(`${API}/sponsors/${id}`, { method: 'DELETE' });
    setSponsors(prev => prev.filter(s => s.id !== id));
  };

  const official = sponsors.filter(s => s.category === 'OFFICIAL PARTNERS');
  const media    = sponsors.filter(s => s.category === 'MEDIA PARTNERS');

  return (
    <footer className={styles.footer}>

      {/* Sponsors strip */}
      <div className={styles.sponsorsStrip}>
        <div className={styles.inner}>

          <div className={styles.stripRow}>
            <span className={styles.sponsorLabel}>OFFICIAL PARTNERS</span>
            <div className={styles.logoRow}>
              {official.map(s => (
                <div key={s.id} className={styles.logoCard}>
                  {s.logoUrl
                    ? <img src={s.logoUrl} alt={s.name} className={styles.logoImg} />
                    : <span className={styles.logoText}>{s.name}</span>}
                  {isStaff && (
                    <div className={styles.logoActions}>
                      <button onClick={() => openEdit(s)} className={styles.logoActionBtn} title="Edit">✏️</button>
                      <button onClick={() => handleDelete(s.id)} className={styles.logoActionBtn} title="Remove">🗑️</button>
                    </div>
                  )}
                </div>
              ))}
              {isStaff && (
                <button className={styles.addSponsorBtn} onClick={openAdd} title="Add Sponsor">+ Add</button>
              )}
            </div>
          </div>

          {(media.length > 0 || isStaff) && (
            <>
              <div className={styles.sponsorDivider} />
              <div className={styles.stripRow}>
                <span className={styles.sponsorLabel}>MEDIA PARTNERS</span>
                <div className={styles.logoRow}>
                  {media.map(s => (
                    <div key={s.id} className={styles.logoCard}>
                      {s.logoUrl
                        ? <img src={s.logoUrl} alt={s.name} className={styles.logoImg} />
                        : <span className={styles.logoText}>{s.name}</span>}
                      {isStaff && (
                        <div className={styles.logoActions}>
                          <button onClick={() => openEdit(s)} className={styles.logoActionBtn} title="Edit">✏️</button>
                          <button onClick={() => handleDelete(s.id)} className={styles.logoActionBtn} title="Remove">🗑️</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main footer */}
      <div className={styles.main}>
        <div className={`${styles.inner} ${styles.mainGrid}`}>

          {/* Brand */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>⚽ <span>YUFC</span></div>
            <p className={styles.tagline}>
              The official website of Yangon United Football Club — pride of Myanmar football.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="Facebook" className={styles.socialBtn}>f</a>
              <a href="#" aria-label="X/Twitter" className={styles.socialBtn}>𝕏</a>
              <a href="#" aria-label="Instagram" className={styles.socialBtn}>📷</a>
              <a href="#" aria-label="YouTube" className={styles.socialBtn}>▶</a>
              <a href="#" aria-label="TikTok" className={styles.socialBtn}>♪</a>
            </div>
          </div>

          {/* Club */}
          <div className={styles.col}>
            <h4>THE CLUB</h4>
            <ul>
              <li><Link href="/team">First Team</Link></li>
              <li><Link href="/training">Training</Link></li>
              <li><Link href="/news">News</Link></li>
              <li><Link href="/tv">YUFC TV</Link></li>
              <li><Link href="/">Home</Link></li>
            </ul>
          </div>

          {/* Tickets */}
          <div className={styles.col}>
            <h4>TICKETS</h4>
            <ul>
              <li><Link href="/booking">Book Tickets</Link></li>
              <li><Link href="/store">Club Store</Link></li>
              <li><a href="#">VIP Hospitality</a></li>
              <li><a href="#">Season Pass</a></li>
              <li><a href="#">Group Booking</a></li>
            </ul>
          </div>

          {/* Help */}
          <div className={styles.col}>
            <h4>HELP &amp; SUPPORT</h4>
            <ul>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Venue Information</a></li>
              <li><a href="#">Accessibility</a></li>
              <li><a href="#">Refund Policy</a></li>
            </ul>
          </div>

          {/* About */}
          <div className={styles.col}>
            <h4>ABOUT</h4>
            <ul>
              <li><a href="#">About YUFC</a></li>
              <li><a href="#">Myanmar Football Federation</a></li>
              <li><a href="#">Myanmar National League</a></li>
              <li><a href="#">Disciplinary</a></li>
              <li><a href="#">Anti-Doping</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className={`${styles.inner} ${styles.bottomInner}`}>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Legal Notice</a>
          </div>
          <div className={styles.copy}>
            Copyright &copy; 2020 – {year} Yangon United FC. All rights reserved.
          </div>
        </div>
      </div>

      {/* Staff sponsor modal */}
      {modal && (
        <ModalWrapper title={modal.mode === 'add' ? 'Add Sponsor' : 'Edit Sponsor'} onClose={() => setModal(null)} onSave={handleSave}>
          <FormField label="Sponsor Name"><TextInput value={form.name} onChange={f('name')} placeholder="e.g. KBZ Bank" /></FormField>
          <FormField label="Role / Label"><TextInput value={form.role} onChange={f('role')} placeholder="e.g. Official Banking Partner" /></FormField>
          <FormField label="Category">
            <select
              value={form.category}
              onChange={e => f('category')(e.target.value)}
              style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '0.5rem', padding: '0.7rem 1rem', color: '#1a1a1a', fontSize: '1rem', width: '100%' }}
            >
              <option value="OFFICIAL PARTNERS">OFFICIAL PARTNERS</option>
              <option value="MEDIA PARTNERS">MEDIA PARTNERS</option>
            </select>
          </FormField>
          <FormField label="Logo Image"><ImageUpload value={form.logoUrl} onChange={f('logoUrl')} /></FormField>
          <FormField label="Website URL (optional)"><TextInput value={form.websiteUrl} onChange={f('websiteUrl')} placeholder="https://..." /></FormField>
          <FormField label="Display Order (optional)"><TextInput value={String(form.displayOrder)} onChange={f('displayOrder')} placeholder="1, 2, 3 …" /></FormField>
        </ModalWrapper>
      )}

    </footer>
  );
}
