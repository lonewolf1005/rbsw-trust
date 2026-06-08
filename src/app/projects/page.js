'use client';

import { useState } from 'react';
import PageHero from '@/components/PageHero';
import SectionBlock from '@/components/SectionBlock';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import CategoryFilter from '@/components/CategoryFilter';
import CTASection from '@/components/CTASection';
import Button from '@/components/Button';
import { projects, categories } from '@/data/projects';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHero
        overline="Our Work"
        title="Flagship Projects"
        subtitle="Initiatives spanning healthcare, education, infrastructure, and social welfare — each designed for lasting community impact."
        breadcrumbs={[{ label: 'Flagship Projects' }]}
      />

      <SectionBlock bg="white" id="projects-grid">
        <SectionHeading
          overline="Impact Portfolio"
          title="Projects That Define Our Mission"
          subtitle="From life-saving dialysis support to rural solar electrification — explore the initiatives that exemplify our commitment."
          centered
        />

        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="grid grid--3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </SectionBlock>

      <CTASection
        overline="Support Our Work"
        title="Fund a Project"
        description="Every project depends on the generosity of donors and partners. Your contribution can help us expand these programmes to reach more communities."
      >
        <Button href="/donors" variant="primary" size="large">
          Become a Donor
        </Button>
        <Button href="/about-trust" variant="secondary" size="large">
          About the Trust
        </Button>
      </CTASection>
    </>
  );
}
