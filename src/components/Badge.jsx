import styles from './Badge.module.css';

const categoryMap = {
  'Healthcare': 'healthcare',
  'Education': 'education',
  'Infrastructure': 'infrastructure',
  'Social Welfare': 'socialWelfare',
};

export default function Badge({ children, category }) {
  const variant = categoryMap[category] || 'default';

  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {children || category}
    </span>
  );
}
