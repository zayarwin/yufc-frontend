"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShieldCheck, ShoppingCartSimple } from '@phosphor-icons/react';
import styles from './Navbar.module.css';
import { useStaff } from '../context/StaffAuthContext';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isStaff, logout } = useStaff();

  const navLinks = [
    { id: '/', label: 'Home' },
    { id: '/news', label: 'News' },
    { id: '/tv', label: 'YUFC TV' },
    { id: '/team', label: 'First Team' },
    { id: '/training', label: 'Training' },
    { id: '/booking', label: 'YUSC Booking' },
  ];

  return (
    <nav className={`glass ${styles.nav}`}>
      <Link href="/" className={styles.brand}>
        <div className={styles.logo}>
          <span className={styles.logoText}>YUFC</span>
        </div>
        <span className={styles.brandName}>
          Yangon<span>United</span>
        </span>
      </Link>

      <div className={styles.links}>
        {navLinks.map((nav) => (
          <Link
            key={nav.id}
            href={nav.id}
            className={`${styles.link} ${pathname === nav.id ? styles.active : ''}`}
          >
            {nav.label}
          </Link>
        ))}
      </div>

      <div className={styles.actions}>
        {isStaff ? (
          <button
            className={styles.staffActiveBtn}
            title="Exit Staff Mode"
            onClick={logout}
          >
            <ShieldCheck weight="fill" size={20} />
            <span>Staff Mode</span>
          </button>
        ) : (
          <button
            className={styles.adminBtn}
            title="Staff Login"
            onClick={() => router.push('/staff/login')}
          >
            <ShieldCheck weight="regular" />
          </button>
        )}
        <Link href="/store" className="btn-primary">
          <ShoppingCartSimple weight="bold" size={20} /> Shop
        </Link>
      </div>
    </nav>
  );
}
