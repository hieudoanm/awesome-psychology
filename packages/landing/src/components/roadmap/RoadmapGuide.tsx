import type { FC } from 'react';
import { PiBrain, PiCompass, PiFirstAid } from 'react-icons/pi';

const GITHUB = 'https://github.com/hieudoanm/awesome-psychology';

const PRINCIPLES = [
  {
    icon: PiCompass,
    title: 'Follow the sequence flexibly',
    body: 'The stages move from concepts to measurement and then to practice. Use the order as a default path, not a rigid prerequisite chain.',
  },
  {
    icon: PiBrain,
    title: 'Connect theory to interaction',
    body: 'Each game or scale is most useful when you connect it back to the psychological process it illustrates.',
  },
  {
    icon: PiFirstAid,
    title: 'Respect clinical boundaries',
    body: 'Clinical notes and screening scales are educational. They do not diagnose, treat or replace professional care.',
  },
] as const;

const FAQS = [
  {
    question: 'Do I need to complete every topic?',
    answer:
      'No. The roadmap covers the full catalogue, but you can skip topics that are not relevant to your goal. Use skipped rather than done so your progress remains honest.',
  },
  {
    question: 'Are the cognitive games proven brain training?',
    answer:
      'The games provide focused practice with attention, memory and reasoning demands. That does not by itself establish far transfer or broad cognitive enhancement; interpret them as interactive exercises, not medical or educational guarantees.',
  },
  {
    question: 'Where is my progress stored?',
    answer:
      'Progress is stored only in your browser using local storage. It is not uploaded, synchronised or associated with an account.',
  },
  {
    question: 'Can the roadmap change?',
    answer:
      'Yes. The roadmap ordering is maintained in packages/data/roadmap.json while the resources themselves remain in resources.csv. Contributions and corrections are welcome on GitHub.',
  },
] as const;

const RoadmapGuide: FC = () => (
  <section aria-labelledby="roadmap-guide-heading" className="py-12">
    <div className="mb-8 max-w-3xl">
      <p className="text-primary text-sm font-bold tracking-wide uppercase">
        How to use it
      </p>
      <h2
        id="roadmap-guide-heading"
        className="text-base-content mt-2 text-3xl font-bold tracking-tight">
        A roadmap for learning, not a clinical pathway
      </h2>
      <p className="text-base-content/60 mt-4 leading-relaxed">
        Inspired by roadmap.sh, the path turns the catalogue into a sequence of
        concise topics with local progress tracking. The difference is
        important: this is a self-directed educational map, not professional
        psychological advice.
      </p>
    </div>

    <div className="grid gap-4 md:grid-cols-3">
      {PRINCIPLES.map(({ icon: Icon, title, body }) => (
        <article
          key={title}
          className="card border-base-300 bg-base-100 border">
          <div className="card-body gap-3 p-5">
            <Icon className="text-primary h-6 w-6" />
            <h3 className="text-base-content font-bold">{title}</h3>
            <p className="text-base-content/60 text-sm leading-relaxed">
              {body}
            </p>
          </div>
        </article>
      ))}
    </div>

    <div className="mt-10 grid gap-3 lg:grid-cols-2">
      {FAQS.map(({ question, answer }) => (
        <details
          key={question}
          className="collapse-plus border-base-300 bg-base-100 collapse border">
          <summary className="collapse-title text-base-content font-semibold">
            {question}
          </summary>
          <div className="collapse-content text-base-content/60 text-sm leading-relaxed">
            <p>{answer}</p>
            {question === 'Can the roadmap change?' && (
              <p className="mt-2">
                <a
                  href={`${GITHUB}/blob/master/CONTRIBUTING.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline">
                  Read the contribution guide
                </a>
                .
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  </section>
);

RoadmapGuide.displayName = 'RoadmapGuide';

export default RoadmapGuide;
