import styles from './CTASection.module.css';

export default function CTASection({ overline, title, description, children }) {
  return (
    <section className={`${styles.cta} section-padding`}>
      <div className={styles.ctaBg} />
      <div className={`container ${styles.ctaInner}`}>
        {overline && <span className={styles.ctaOverline}>{overline}</span>}
        <h2 className={styles.ctaTitle}>{title}</h2>
        {description && <p className={styles.ctaDesc}>{description}</p>}
        {children && <div className={styles.ctaActions}>{children}</div>}
      </div>
    </section>
  );
}
