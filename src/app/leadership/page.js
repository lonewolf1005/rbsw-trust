import PageHero from '@/components/PageHero';
import SectionBlock from '@/components/SectionBlock';
import styles from './page.module.css';

export const metadata = {
  title: 'Leadership',
  description: 'Meet the leaders of Rotary Bangalore Southwest Trust — experienced Rotarians guiding our philanthropic mission.',
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        overline="Leadership"
        title="Trust Leadership"
        subtitle="Experienced Rotarians and professionals guiding our trust's mission with integrity, vision, and commitment."
        breadcrumbs={[{ label: 'Leadership' }]}
      />

      <SectionBlock bg="white" id="coming-soon">
        <div className={styles.comingSoon}>
          <div className={styles.comingIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h2 className={styles.comingTitle}>Coming Soon</h2>
          <p className={styles.comingText}>
            We are currently updating the leadership profiles for Rotary Bangalore Southwest Trust.
            This section will feature the Board of Trustees, Advisory Council, and Past Chairs.
          </p>
          <p className={styles.comingNote}>
            Please check back soon for the complete leadership directory.
          </p>
        </div>
      </SectionBlock>
    </>
  );
}
