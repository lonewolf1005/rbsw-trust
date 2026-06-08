'use client';

import styles from './CategoryFilter.module.css';

export default function CategoryFilter({ categories, active, onChange, centered = true }) {
  return (
    <div className={`${styles.filter} ${centered ? styles.filterCentered : ''}`}>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`${styles.pill} ${active === cat ? styles.pillActive : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
