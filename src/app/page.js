import PageHero from '@/components/PageHero';
import SectionBlock from '@/components/SectionBlock';
import SectionHeading from '@/components/SectionHeading';
import StatCard from '@/components/StatCard';
import ProjectCard from '@/components/ProjectCard';
import CTASection from '@/components/CTASection';
import Button from '@/components/Button';
import { stats } from '@/data/stats';
import { projects } from '@/data/projects';
import { siteConfig } from '@/data/siteConfig';
import styles from './page.module.css';

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* ── Hero with Logo ── */}
      <PageHero
        isHome
        overline="Rotary Bangalore Southwest"
        title="Building Legacy. Scaling Impact."
        subtitle="Established in 1981 — a structured philanthropic trust built on four decades of Rotary service, dedicated to creating lasting change across healthcare, education, and community welfare."
      >
        <Button href="/about-trust" variant="primary" size="large">
          Explore Our Work
        </Button>
        <Button href={`mailto:${siteConfig.email}`} variant="secondary" size="large">
          Contact Us
        </Button>
      </PageHero>

      {/* ── About the Trust ── */}
      <SectionBlock bg="offwhite" id="about-preview">
        <div className={styles.twoCol}>
          <div>
            <SectionHeading
              overline="Who We Are"
              title="A Trust Built on Service"
              subtitle="Rotary Bangalore Southwest Trust is the structured philanthropic arm of one of Bangalore's most prominent Rotary clubs — formalising decades of community impact into a scalable, transparent platform for lasting change."
            />
            <p className={styles.bodyText}>
              Chartered on 14th December 1981 and sponsored by Rotary Club of Bangalore South, our club has been at the forefront of community service for over four decades. The trust extends this legacy into a structured framework for long-term institutional impact.
            </p>
            <div className={styles.aboutAction}>
              <Button href="/about-trust" variant="ghost" arrow>
                Learn about the Trust
              </Button>
            </div>
          </div>
          <div className={styles.highlightCard}>
            <div className={styles.highlightIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 className={styles.highlightTitle}>Our Vision</h3>
            <p className={styles.highlightText}>
              To be a beacon of structured philanthropy in Bangalore — transforming lives through sustained, transparent, and impactful initiatives in healthcare, education, and community welfare.
            </p>
            <div className={styles.highlightDivider} />
            <h3 className={styles.highlightTitle}>Our Mission</h3>
            <p className={styles.highlightText}>
              To scale the impact of Rotary Bangalore Southwest&apos;s four-decade legacy through institutional governance, strategic partnerships, and accountable project execution.
            </p>
          </div>
        </div>
      </SectionBlock>

      {/* ── Legacy Connection ── */}
      <SectionBlock bg="white" id="legacy-section">
        <div className={styles.legacySection}>
          <SectionHeading
            overline="Our Heritage"
            title="Rooted in Rotary. Driven by Purpose."
            centered
          />
          <p className={styles.legacyText}>
            Sponsored by Rotary Club of Bangalore South, our Club and Trust were established together in 1981 with a clear mandate: serve the community with integrity, scale, and dedication. Over 40+ years, we have championed causes from pediatric healthcare to rural education, from solar energy access to cancer awareness. This legacy continues to grow with strong institutional purpose.
          </p>
          <div className={styles.legacyTimeline}>
            <div className={styles.legacyStep}>
              <div className={styles.legacyYear}>1981</div>
              <div className={styles.legacyLabel}>Club & Trust Formed</div>
            </div>
            <div className={styles.legacyLine} />
            <div className={styles.legacyStep}>
              <div className={styles.legacyYear}>19+</div>
              <div className={styles.legacyLabel}>Major Projects</div>
            </div>
            <div className={styles.legacyLine} />
            <div className={styles.legacyStep}>
              <div className={styles.legacyYear}>3</div>
              <div className={styles.legacyLabel}>Clubs Sponsored</div>
            </div>
            <div className={styles.legacyLine} />
            <div className={styles.legacyStep}>
              <div className={styles.legacyYear}>40+</div>
              <div className={styles.legacyLabel}>Years of Service</div>
            </div>
          </div>
        </div>
      </SectionBlock>

      {/* ── Impact Snapshot ── */}
      <SectionBlock bg="navy" id="impact-section">
        <SectionHeading
          overline="Our Impact"
          title="Decades of Measurable Difference"
          centered
          onDark
        />
        <div className="grid grid--4">
          {stats.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </div>
      </SectionBlock>

      {/* ── Flagship Projects Preview ── */}
      <SectionBlock bg="white" id="projects-preview">
        <SectionHeading
          overline="Our Work"
          title="Flagship Projects"
          subtitle="Initiatives that define our commitment to community transformation — from life-saving healthcare infrastructure to empowering education programmes."
          centered
        />
        <div className="grid grid--3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
        <div className={styles.sectionAction}>
          <Button href="/projects" variant="outline" arrow>
            View All Projects
          </Button>
        </div>
      </SectionBlock>

      {/* ── CTA ── */}
      <CTASection
        overline="Get Involved"
        title="Partner with Us"
        description="Whether you're an individual donor, a corporate CSR partner, or a fellow Rotarian — your support amplifies our impact. Together, we can build a legacy of lasting change."
      >
        <Button href={`mailto:${siteConfig.email}`} variant="primary" size="large">
          Contact Us
        </Button>
        <Button href="/about-trust" variant="secondary" size="large">
          Learn More
        </Button>
      </CTASection>
    </>
  );
}
