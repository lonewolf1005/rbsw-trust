import Link from 'next/link';
import styles from './Button.module.css';

export default function Button({
  children,
  href,
  variant = 'primary',
  size,
  arrow = false,
  className = '',
  ...props
}) {
  const classes = [
    styles.button,
    styles[variant],
    size && styles[size],
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {children}
      {arrow && (
        <svg className={styles.arrow} viewBox="0 0 16 16" fill="none">
          <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );

  if (href) {
    const isMailto = href.startsWith('mailto:');
    const isExternal = href.startsWith('http');
    if (isMailto) {
      return (
        <a href={href} className={classes} {...props}>
          {content}
        </a>
      );
    }
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
