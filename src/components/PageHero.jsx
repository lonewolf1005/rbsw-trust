import Link from 'next/link';
import styles from './PageHero.module.css';

export default function PageHero({
  overline,
  title,
  subtitle,
  isHome = false,
  centered = true,
  breadcrumbs,
  children,
}) {
  return (
    <div className={`${styles.hero} ${isHome ? styles.heroHome : ''}`}>
      <div className={styles.heroBg} />
      <div className={styles.heroPattern} />

      <div className={`${styles.heroContent} ${centered ? styles.heroContentCentered : ''}`}>
        {breadcrumbs && (
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i}>
                <span className={styles.breadcrumbSep}>/</span>
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {overline && <span className={styles.overline}>{overline}</span>}
        <h1 className={isHome ? styles.title : styles.titleSub}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

        {children && (
          <div className={styles.heroActions}>
            {children}
          </div>
        )}
      </div>

      <div className={styles.heroLine} />
    </div>
  );
}
