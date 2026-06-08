import styles from './LeadershipCard.module.css';

export default function LeadershipCard({ name, role, bio, initials, image }) {
  return (
    <div className={styles.card}>
      <div className={styles.avatar}>
        {image ? (
          <img src={image} alt={name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
        ) : (
          <span className={styles.initials}>{initials}</span>
        )}
      </div>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>
      <p className={styles.bio}>{bio}</p>
    </div>
  );
}
