'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/siteConfig';
import styles from './Header.module.css';

const navItems = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    children: [
      { label: 'Our Club', href: '/about-club' },
      { label: 'Our Trust', href: '/about-trust' },
    ],
  },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Projects', href: '/projects' },
  { label: 'Donors', href: '/donors' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const aboutRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      setShowScrollButton(window.scrollY > 200);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!aboutOpen) {
      return undefined;
    }

    const handleOutsideClick = (event) => {
      if (aboutRef.current && !aboutRef.current.contains(event.target)) {
        setAboutOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setAboutOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [aboutOpen]);

  const isActive = (href) => pathname === href || pathname === href + '/';

  return (
    <>
      <header className={`${styles.header} ${scrolled || mobileOpen ? styles.scrolled : ''}`} id="site-header">
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label="RBSW Trust Home">
            <img
              src="/images/Rotary Logo_EN21 (1).png"
              alt="Rotary Bangalore Southwest"
              className={styles.logoImg}
            />
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`${styles.navItem} ${aboutOpen ? styles.navItemOpen : ''}`}
                  ref={aboutRef}
                  onMouseEnter={() => setAboutOpen(true)}
                  onMouseLeave={() => setAboutOpen(false)}
                >
                  <button
                    type="button"
                    className={`${styles.navLink} ${
                      item.children.some((c) => isActive(c.href)) ? styles.active : ''
                    }`}
                    aria-haspopup="true"
                    aria-expanded={aboutOpen}
                    aria-controls="about-menu"
                    onClick={() => setAboutOpen((current) => !current)}
                    onFocus={() => setAboutOpen(true)}
                  >
                    {item.label}
                    <svg className={styles.chevron} viewBox="0 0 12 12" fill="none">
                      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className={styles.dropdown} id="about-menu" aria-label="About submenu">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} className={styles.dropLink}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div key={item.label} className={styles.navItem}>
                  <Link href={item.href} className={`${styles.navLink} ${isActive(item.href) ? styles.active : ''}`}>
                    {item.label}
                  </Link>
                </div>
              )
            )}
          </nav>

          <a href={`mailto:${siteConfig.email}`} className={styles.cta}>
            Contact Us
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <button
            className={`${styles.burger} ${mobileOpen ? styles.burgerOpen : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`${styles.mobilePanel} ${mobileOpen ? styles.mobilePanelOpen : ''}`}>
        {navItems.map((item) =>
          item.children ? (
            <div key={item.label}>
              <span className={styles.mobileLabel}>{item.label}</span>
              <div className={styles.mobileSub}>
                {item.children.map((child) => (
                  <Link key={child.href} href={child.href} className={styles.mobileLink}>{child.label}</Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.label} href={item.href} className={styles.mobileLink}>{item.label}</Link>
          )
        )}
        <a href={`mailto:${siteConfig.email}`} className={styles.mobileCta}>Contact Us</a>
      </div>

      <button
        type="button"
        className={`${styles.scrollTop} ${showScrollButton ? styles.scrollTopVisible : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
