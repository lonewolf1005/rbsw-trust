import styles from './SectionBlock.module.css';

export default function SectionBlock({ children, bg = 'white', className = '', id }) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[bg]} section-padding ${className}`}
    >
      <div className="container">
        {children}
      </div>
    </section>
  );
}
