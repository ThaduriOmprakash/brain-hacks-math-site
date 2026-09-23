import { Link } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import SEO from '../components/SEO.jsx'
import { categories } from '../data/tricks.js'

export default function Cheatsheets() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SEO
        title="Mental Math Cheatsheets | Brain Hacks Math"
        description="Keep the best mental math shortcuts in one place with quick-reference cheatsheets for multiplication, squares, percentages, and exams."
        path="/cheatsheets"
      />
      <h1 className="text-4xl md:text-5xl -rotate-1">Mental math cheatsheets</h1>
      <p className="mt-3 text-lg text-pencil/70 max-w-[55ch]">
        Quick reminders for the shortcuts worth keeping close while you practise.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        {categories.map((category, index) => (
          <Card
            key={category.slug}
            tone="postit"
            rotate={index % 2 === 0 ? '-rotate-1' : 'rotate-1'}
            className="h-full"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid place-items-center h-10 w-10 rounded-full border-2 border-pencil font-heading text-xl"
              >
                {category.icon}
              </span>
              <h2 className="text-2xl">{category.title}</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {category.tricks.map((trick) => (
                <li key={trick.slug}>
                  <Link
                    to={`/tricks/${category.slug}/${trick.slug}`}
                    className="group flex items-baseline justify-between gap-4 border-b border-pencil/20 pb-2"
                  >
                    <span className="group-hover:underline decoration-wavy underline-offset-4">
                      {trick.title}
                    </span>
                    <span aria-hidden="true" className="text-xl shrink-0">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}