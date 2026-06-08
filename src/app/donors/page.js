import PageHero from '@/components/PageHero';
import SectionBlock from '@/components/SectionBlock';
import { siteConfig } from '@/data/siteConfig';
import styles from './page.module.css';

export const metadata = {
  title: 'Major Donors',
  description: 'Our Major Donors — the individuals and organisations whose generosity powers our community impact programmes.',
};

export default function DonorsPage() {
  return (
    <>
      <PageHero
        overline="Our Supporters"
        title="Major Donors"
        subtitle="The individuals and organisations whose generosity powers every initiative, every project, and every life we touch."
        breadcrumbs={[{ label: 'Major Donors' }]}
      />

      <SectionBlock bg="white" id="coming-soon">
        <div className={styles.comingSoon}>
          <div className={styles.comingIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <h2 className={styles.comingTitle}>Coming Soon</h2>
          <p className={styles.comingText}>
            We are currently compiling the donor recognition wall for Rotary Bangalore Southwest Trust.
            This page will feature our Platinum, Gold, and Silver Circle donors who make our impact possible.
          </p>
          <p className={styles.comingNote}>
            Interested in becoming a donor? Reach out to us at{' '}
            <a href={`mailto:${siteConfig.email}`} style={{ color: 'var(--color-blue-600)', textDecoration: 'underline' }}>
              {siteConfig.email}
            </a>
          </p>
        </div>
      </SectionBlock>
    </>
  );
}
