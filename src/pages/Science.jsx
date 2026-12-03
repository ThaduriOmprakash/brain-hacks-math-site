import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import SEO from '../components/SEO.jsx'
import { scienceCategories } from '../data/science.js'

export default function Science() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SEO
        title="Science Lessons | Learn Beyond Books"
        description="Explore physics, chemistry and biology through clear explanations, examples and key ideas."
        path="/science"
      />
      <Badge className="mb-5">Physics · Chemistry · Biology</Badge>
      <h1 className="text-4xl md:text-5xl -rotate-1">Science made understandable</h1>
      <p className="mt-4 max-w-[58ch] text-lg text-pencil/70">
        Explore how the natural world works with simple explanations, practical examples and memorable ideas.
      </p>

      <div className="mt-14 space-y-14">
        {scienceCategories.map((category, categoryIndex) => (
          <section key={category.slug} id={category.slug} className="scroll-mt-8">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 place-items-center rounded-full border-2 border-pencil bg-postit font-heading text-2xl"
              >
                {category.icon}
              </span>
              <h2 className="text-3xl">{category.title}</h2>
            </div>
            <p className="ml-15 mt-1 text-pencil/70">{category.tagline}</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.topics.map((topic, topicIndex) => (
                <Card
                  key={topic.slug}
                  rotate={topicIndex % 2 === 0 ? '-rotate-1' : 'rotate-1'}
                  className="h-full"
                >
                  <Badge tone="white" className="text-xs">Topic {topicIndex + 1}</Badge>
                  <h3 className="mt-4 text-xl">{topic.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-pencil/70">{topic.summary}</p>
                  <p className="mt-5 rounded-wobbly-sm border-2 border-dashed border-pencil/30 bg-white/60 p-3 font-heading text-lg">
                    {topic.example}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Card tone="postit" rotate="rotate-1" className="mt-16 text-center md:p-10">
        <h2 className="text-3xl">More science lessons are coming</h2>
        <p className="mx-auto mt-3 max-w-[50ch] text-pencil/70">
          Each subject will grow into detailed lessons, diagrams, examples and practice questions.
        </p>
      </Card>
    </div>
  )
}
