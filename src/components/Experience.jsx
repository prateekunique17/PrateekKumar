import SectionHeading from './SectionHeading';
import ExperienceTimeline from './ExperienceTimeline';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-b border-[var(--border-color)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Along the way"
          title="Experience"
          subtitle="Internships and campus teamwork where I learned to ship websites for real businesses and collaborate on AI projects."
        />

        <ExperienceTimeline />
      </div>
    </section>
  );
}
