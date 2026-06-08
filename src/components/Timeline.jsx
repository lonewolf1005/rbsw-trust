import styles from './Timeline.module.css';

export function Timeline({ children }) {
  return <div className={styles.timeline}>{children}</div>;
}

export function TimelineItem({ years, name, bio, initials, index }) {
  const isLeft = index % 2 === 0;

  return (
    <div className={`${styles.item} ${isLeft ? styles.itemLeft : styles.itemRight}`}>
      <div className={styles.dot} />
      <div>
        <div className={styles.avatar}>
          <span className={styles.avatarInitials}>{initials}</span>
        </div>
        <div className={styles.years}>{years}</div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.bio}>{bio}</p>
      </div>
    </div>
  );
}
