import styles from './SectionHeading.module.css';

export default function SectionHeading({
  overline,
  title,
  subtitle,
  centered = false,
  onDark = false,
  divider = true,
}) {
  return (
    <div className={`${styles.heading} ${centered ? styles.centered : ''} ${onDark ? styles.onDark : ''}`}>
      {overline && <span className={styles.overline}>{overline}</span>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {divider && <div className={styles.divider} />}
    </div>
  );
}
