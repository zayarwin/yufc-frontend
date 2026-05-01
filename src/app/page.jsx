"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CalendarPlus, ArrowRight, User } from '@phosphor-icons/react';
import styles from './page.module.css';
import { useStaff } from '../context/StaffAuthContext';
import ModalWrapper, { FormField, TextInput, TextArea } from '../components/StaffUI';

const API = process.env.NEXT_PUBLIC_API_BASE;

const DEFAULT_HERO = {
  badge: 'Next Match: 2 Days',
  title: 'Lions of',
  titleAccent: 'Yangon',
  desc: 'Experience the pride, passion, and power of Yangon United FC. Get your tickets, book our premier sports complex, and gear up.',
};

const DEFAULT_PLAYERS = [
  { id: 'dp1', number: 4, name: 'David Htan (C)', position: 'Defender', imageUrl: '' },
  { id: 'dp2', number: 77, name: 'Maung Maung Lwin', position: 'Midfielder', imageUrl: '' },
  { id: 'dp3', number: 11, name: 'Oakkar Naing', position: 'Forward', imageUrl: '' },
  { id: 'dp4', number: 15, name: 'Asano Shuto', position: 'Defender', imageUrl: '' },
];

export default function Home() {
  const { isStaff } = useStaff();
  const [players, setPlayers] = useState(DEFAULT_PLAYERS);
  const [hero, setHero] = useState(() => {
    try {
      const saved = localStorage.getItem('yufc_hero');
      return saved ? JSON.parse(saved) : DEFAULT_HERO;
    } catch { return DEFAULT_HERO; }
  });
  const [heroModal, setHeroModal] = useState(false);
  const [heroForm, setHeroForm] = useState(DEFAULT_HERO);

  useEffect(() => {
    fetch(`${API}/players`)
      .then(r => r.json())
      .then(data => { if (data.length > 0) setPlayers(data.slice(0, 4)); })
      .catch(() => {});
    try {
      const saved = localStorage.getItem('yufc_hero');
      if (saved) setHero(JSON.parse(saved));
    } catch {}
  }, []);

  const openHeroEdit = () => { setHeroForm(hero); setHeroModal(true); };
  const saveHero = () => {
    setHero(heroForm);
    localStorage.setItem('yufc_hero', JSON.stringify(heroForm));
    setHeroModal(false);
  };
  const h = (key) => (val) => setHeroForm(prev => ({ ...prev, [key]: val }));

  return (
    <div className="animate-fade-in">
      <div className={styles.heroPattern}>
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <div className={styles.pulseBadge}>
              <span className="pulse-dot"></span>
              {hero.badge}
            </div>

            <h1 className={styles.heroTitle}>
              {hero.title} <br />
              <span className="text-gradient">{hero.titleAccent}</span>
            </h1>

            <p className={styles.heroDesc}>{hero.desc}</p>

            <div className={styles.heroActions}>
              <Link href="/booking" className="btn-primary">
                Book YUSC <CalendarPlus size={24} weight="bold" />
              </Link>
              <button className="btn-outline">Buy Tickets</button>
              {isStaff && (
                <button
                  onClick={openHeroEdit}
                  style={{
                    background: 'rgba(72,199,142,0.15)', border: '1px solid var(--yufc-teal)',
                    borderRadius: '2rem', color: 'var(--yufc-teal)', cursor: 'pointer',
                    padding: '0.6rem 1.2rem', fontWeight: '700', fontSize: '0.875rem',
                  }}>
                  ✏️ Edit Hero
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.squadSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Featured <span>Squad</span>
          </h2>
          <Link href="/team" className={styles.viewAll}>
            View All <ArrowRight weight="bold" />
          </Link>
        </div>

        <div className={styles.squadGrid}>
          {players.map((player) => (
            <div key={player.id} className={`card-glass ${styles.playerCard}`}>
              <div className={styles.playerImgPlaceholder} style={{ overflow: 'hidden' }}>
                {player.imageUrl
                  ? <img src={player.imageUrl} alt={player.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <User size={120} weight="fill" color="var(--yufc-darker)" />}
              </div>
              <div className={styles.playerInfo}>
                <div className={styles.playerHeader}>
                  <div>
                    <h3 className={styles.playerName}>{player.name}</h3>
                    <p className={styles.playerPos}>{player.position}</p>
                  </div>
                  <span className={styles.playerNo}>{player.number}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {heroModal && (
        <ModalWrapper title="Edit Hero Section" onClose={() => setHeroModal(false)} onSave={saveHero}>
          <FormField label="Match Badge Text"><TextInput value={heroForm.badge} onChange={h('badge')} placeholder="Next Match: 2 Days" /></FormField>
          <FormField label="Title Line 1"><TextInput value={heroForm.title} onChange={h('title')} placeholder="Lions of" /></FormField>
          <FormField label="Title Accent (green)"><TextInput value={heroForm.titleAccent} onChange={h('titleAccent')} placeholder="Yangon" /></FormField>
          <FormField label="Description"><TextArea value={heroForm.desc} onChange={h('desc')} placeholder="Subtitle text..." rows={3} /></FormField>
        </ModalWrapper>
      )}
    </div>
  );
}

