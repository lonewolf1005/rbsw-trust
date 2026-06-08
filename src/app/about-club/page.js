import PageHero from '@/components/PageHero';
import SectionBlock from '@/components/SectionBlock';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';
import Button from '@/components/Button';
import { achievements } from '@/data/achievements';
import { siteConfig } from '@/data/siteConfig';
import styles from './page.module.css';

export const metadata = {
  title: 'About Our Club',
  description: 'Learn about Rotary Club of Bangalore Southwest — chartered in 1981, with 43+ years of impactful community service across healthcare, education, and social welfare.',
};

export default function AboutClubPage() {
  const serviceAreas = [
    {
      title: 'Healthcare',
      description: 'Dialysis centres, pediatric chemotherapy support, NICU facilities, cancer awareness campaigns.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
    },
    {
      title: 'Education',
      description: 'Science laboratories, digital classrooms, interactive teaching aids, dictionary distribution.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
    {
      title: 'Infrastructure',
      description: 'Solar lighting systems, water filtration plants, computer laboratories, comfort stations.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
        </svg>
      ),
    },
    {
      title: 'Social Welfare',
      description: 'Scholarships, free meals for caregivers, community health camps, Polio Plus drives.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <PageHero
        overline="About"
        title="Our Club"
        subtitle="Chartered in 1981. Four decades of unwavering commitment to community service."
        breadcrumbs={[{ label: 'About Our Club' }]}
      />

      {/* History */}
      <SectionBlock bg="white" id="club-history">
        <div className={styles.twoCol}>
          <div>
            <SectionHeading
              overline="Our History"
              title="A Legacy Chartered in Service"
            />
            <p className={styles.bodyText}>
              Rotary Bangalore Southwest is one of the prominent Rotary Clubs in Bangalore City. It was chartered on <strong>{siteConfig.charteredDate}</strong>, sponsored by <strong>{siteConfig.sponsoredBy}</strong>.
            </p>
            <p className={styles.bodyText}>
              The Club meets every {siteConfig.meetingDay} at 7:00 PM at {siteConfig.meetingVenue}. The members are from well-known business concerns and professionals mainly residing in the southern part of Bangalore.
            </p>
            <p className={styles.bodyText}>
              The Club has several achievements to its credit across Community Service — including Polio Plus Camps, massive tree planting programmes, solar lamp distribution, dictionary distribution, career planning for youth and women, and much more.
            </p>
          </div>
          <div className={styles.factsCard}>
            <h4 className={styles.factsTitle}>Key Facts</h4>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Chartered</span>
              <span className={styles.factValue}>{siteConfig.charteredDate}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Sponsored By</span>
              <span className={styles.factValue}>{siteConfig.sponsoredBy}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Meetings</span>
              <span className={styles.factValue}>Tuesdays, 7:00 PM</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Venue</span>
              <span className={styles.factValue}>MENTS Hospital, BSK 2nd Stage</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>District</span>
              <span className={styles.factValue}>RI District 3190</span>
            </div>
          </div>
        </div>
      </SectionBlock>

      {/* Service Areas */}
      <SectionBlock bg="offwhite" id="service-areas">
        <SectionHeading
          overline="What We Do"
          title="Areas of Service"
          subtitle="Our club's service extends across four core areas, each addressing critical community needs."
          centered
        />
        <div className="grid grid--4">
          {serviceAreas.map((area) => (
            <div key={area.title} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{area.icon}</div>
              <h3 className={styles.serviceTitle}>{area.title}</h3>
              <p className={styles.serviceDesc}>{area.description}</p>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Achievements */}
      <SectionBlock bg="white" id="achievements">
        <SectionHeading
          overline="Our Impact"
          title="Major Achievements"
          subtitle="19 milestone projects that have significantly served communities across Bangalore and beyond."
        />
        <div className={styles.achievementsList}>
          {achievements.map((item, i) => (
            <div key={i} className={styles.achievementItem}>
              <span className={styles.achievementNum}>{String(i + 1).padStart(2, '0')}</span>
              <p className={styles.achievementText}>{item}</p>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Sponsored Clubs */}
      <SectionBlock bg="offwhite" id="sponsored-clubs">
        <SectionHeading
          overline="Extending the Network"
          title="Clubs We Have Sponsored"
          subtitle="Our club's influence extends beyond direct service — we have sponsored three new Rotary clubs, expanding the Rotary network in Karnataka."
          centered
        />
        <div className="grid grid--3">
          {siteConfig.sponsoredClubs.map((club) => (
            <div key={club} className={styles.sponsoredCard}>
              <div className={styles.sponsoredIcon}>R</div>
              <h3 className={styles.sponsoredName}>{club}</h3>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* CTA to Trust */}
      <CTASection
        overline="The Next Chapter"
        title="From Club to Trust"
        description="The RBSW Trust formalises our club's four-decade legacy into a structured platform for institutional philanthropy. Discover how the trust scales our impact."
      >
        <Button href="/about-trust" variant="primary" size="large" arrow>
          About the Trust
        </Button>
      </CTASection>
    </>
  );
}
