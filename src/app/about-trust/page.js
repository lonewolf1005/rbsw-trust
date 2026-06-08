import PageHero from '@/components/PageHero';
import SectionBlock from '@/components/SectionBlock';
import SectionHeading from '@/components/SectionHeading';
import CTASection from '@/components/CTASection';
import Button from '@/components/Button';
import styles from './page.module.css';

export const metadata = {
  title: 'About Our Trust',
  description: 'Discover the vision, mission, and governance structure of Rotary Bangalore Southwest Trust — a structured platform for scaling long-term philanthropic impact.',
};

export default function AboutTrustPage() {
  const focusAreas = [
    { title: 'Healthcare', desc: 'Life-saving infrastructure, treatment support, and preventive health programmes.', icon: '🏥' },
    { title: 'Education', desc: 'Digital classrooms, science labs, scholarships, and learning tools for underserved communities.', icon: '📚' },
    { title: 'Social Welfare', desc: 'Community nutrition, caregiver support, awareness campaigns, and vocational training.', icon: '🤝' },
    { title: 'Infrastructure', desc: 'Sustainable energy, clean water systems, and essential facilities for public institutions.', icon: '⚡' },
  ];

  return (
    <>
      <PageHero
        overline="About"
        title="Our Trust"
        subtitle="A structured philanthropic foundation — scaling four decades of Rotary service into lasting institutional impact."
        breadcrumbs={[{ label: 'About Our Trust' }]}
      />

      {/* Vision & Mission */}
      <SectionBlock bg="white" id="vision-mission">
        <SectionHeading
          overline="Our Direction"
          title="Vision & Mission"
          centered
        />
        <div className={styles.vmGrid}>
          <div className={styles.vmCard}>
            <div className={styles.vmIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <h3 className={styles.vmTitle}>Our Vision</h3>
            <p className={styles.vmText}>
              To be a beacon of structured philanthropy in Bangalore — transforming lives through sustained, transparent, and impactful initiatives in healthcare, education, and community welfare. We envision a future where every community member has access to quality healthcare, education, and opportunities for growth.
            </p>
          </div>
          <div className={styles.vmCard}>
            <div className={styles.vmIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h3 className={styles.vmTitle}>Our Mission</h3>
            <p className={styles.vmText}>
              To scale the impact of Rotary Bangalore Southwest&apos;s four-decade legacy through institutional governance, strategic partnerships, and accountable project execution. We commit to maintaining the highest standards of transparency, efficiency, and community engagement in all our initiatives.
            </p>
          </div>
        </div>
      </SectionBlock>

      {/* Purpose */}
      <SectionBlock bg="offwhite" id="purpose">
        <div className={styles.purposeSection}>
          <SectionHeading
            overline="Why We Exist"
            title="The Purpose of the Trust"
            centered
          />
          <p className={styles.purposeText}>
            Since our inception in 1981, Rotary Club of Bangalore Southwest and its Trust have driven community impact through direct service. The Trust was established concurrently with the club to create a structured, governed, and scalable platform that can undertake larger initiatives, attract institutional partnerships, and ensure the long-term sustainability of our programmes.
          </p>
          <p className={styles.purposeText}>
            The trust provides the governance framework, financial transparency, and institutional credibility necessary to partner with government agencies, corporate CSR programmes, and international Rotary foundations — amplifying our impact far beyond what a club alone could achieve.
          </p>
        </div>
      </SectionBlock>

      {/* Focus Areas */}
      <SectionBlock bg="white" id="focus-areas">
        <SectionHeading
          overline="What We Focus On"
          title="Areas of Impact"
          subtitle="Our trust channels resources into four strategic areas where we can create the greatest measurable difference."
          centered
        />
        <div className="grid grid--4">
          {focusAreas.map((area) => (
            <div key={area.title} className={styles.focusCard}>
              <div className={styles.focusEmoji}>{area.icon}</div>
              <h3 className={styles.focusTitle}>{area.title}</h3>
              <p className={styles.focusDesc}>{area.desc}</p>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Governance */}
      <SectionBlock bg="offwhite" id="governance">
        <SectionHeading
          overline="How We Operate"
          title="Governance & Transparency"
        />
        <div className={styles.govGrid}>
          <div className={styles.govItem}>
            <h4 className={styles.govTitle}>Board Oversight</h4>
            <p className={styles.govDesc}>The trust is governed by a Board of Trustees comprising experienced Rotarians with deep expertise in philanthropy, finance, and community development.</p>
          </div>
          <div className={styles.govItem}>
            <h4 className={styles.govTitle}>Financial Accountability</h4>
            <p className={styles.govDesc}>All trust activities are subject to annual audits. Financial reports are made available to donors and stakeholders, ensuring complete transparency in fund utilisation.</p>
          </div>
          <div className={styles.govItem}>
            <h4 className={styles.govTitle}>Project Governance</h4>
            <p className={styles.govDesc}>Each project undergoes a structured approval process with defined milestones, budgets, and impact metrics — ensuring accountability from inception to completion.</p>
          </div>
          <div className={styles.govItem}>
            <h4 className={styles.govTitle}>Rotary Alignment</h4>
            <p className={styles.govDesc}>The trust operates in full alignment with Rotary International&apos;s guidelines, values, and four-way test — ensuring ethical conduct in all activities.</p>
          </div>
        </div>
      </SectionBlock>

      {/* Roadmap */}
      <SectionBlock bg="white" id="roadmap">
        <SectionHeading
          overline="Looking Ahead"
          title="Future Roadmap"
          subtitle="Strategic milestones guiding the trust's growth and impact over the coming years."
          centered
        />
        <div className={styles.roadmapGrid}>
          <div className={styles.roadmapItem}>
            <div className={styles.roadmapPhase}>Phase 1</div>
            <h4 className={styles.roadmapTitle}>Foundation</h4>
            <p className={styles.roadmapDesc}>Establishing governance, formalising existing projects under the trust umbrella, and building donor relationships.</p>
          </div>
          <div className={styles.roadmapItem}>
            <div className={styles.roadmapPhase}>Phase 2</div>
            <h4 className={styles.roadmapTitle}>Expansion</h4>
            <p className={styles.roadmapDesc}>Scaling flagship programmes, introducing new healthcare and education initiatives, and securing corporate CSR partnerships.</p>
          </div>
          <div className={styles.roadmapItem}>
            <div className={styles.roadmapPhase}>Phase 3</div>
            <h4 className={styles.roadmapTitle}>Institutional Scale</h4>
            <p className={styles.roadmapDesc}>Becoming a model trust within the Rotary ecosystem, with self-sustaining programmes, endowment growth, and replicable impact frameworks.</p>
          </div>
        </div>
      </SectionBlock>

      <CTASection
        overline="Join Our Mission"
        title="Be Part of the Legacy"
        description="Whether as a donor, volunteer, or institutional partner — your involvement strengthens our ability to create lasting change."
      >
        <Button href="/donors" variant="primary" size="large">
          Support the Trust
        </Button>
        <Button href="/leadership" variant="secondary" size="large">
          Meet Our Leadership
        </Button>
      </CTASection>
    </>
  );
}
