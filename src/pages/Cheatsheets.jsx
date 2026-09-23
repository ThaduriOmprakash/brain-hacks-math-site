import Card from '../components/ui/Card.jsx'
import SEO from '../components/SEO.jsx'
import { cheatsheets } from '../data/resources.js'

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

      {cheatsheets.length > 0 ? (
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {cheatsheets.map((sheet, index) => (
            <Card key={sheet.file} tone="postit" rotate={index % 2 === 0 ? '-rotate-1' : 'rotate-1'} className="h-full">
              <p className="text-sm text-pencil/60">{sheet.category}</p>
              <h2 className="mt-2 text-2xl">{sheet.title}</h2>
              <a href={sheet.file} target="_blank" rel="noreferrer" className="mt-5 block">
                <img
                  src={sheet.file}
                  alt={`${sheet.title} cheatsheet`}
                  loading="lazy"
                  className="mt-4 w-full rounded-wobbly-sm border-2 border-pencil/30 object-contain"
                />
                <span className="mt-5 inline-block underline decoration-wavy underline-offset-4">
                  Open full cheatsheet →
                </span>
              </a>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="mt-12 text-center" decoration="tape">
          <h2 className="text-2xl">Cheatsheets are coming soon</h2>
          <p className="mt-3 text-pencil/70">Add your first cheatsheet to the resource list when it is ready.</p>
        </Card>
      )}
    </div>
  )
}