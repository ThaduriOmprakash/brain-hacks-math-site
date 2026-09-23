import Card from '../components/ui/Card.jsx'
import SEO from '../components/SEO.jsx'

const topicSheets = [
  { title: 'Multiplication', folder: 'topics/multiplication' },
  { title: 'Squares and cubes', folder: 'topics/squares-cubes' },
  { title: 'Fast arithmetic', folder: 'topics/fast-arithmetic' },
  { title: 'Percentages and fractions', folder: 'topics/percentages-fractions' },
]

const examSheets = [
  { title: 'School exams', folder: 'exams/school' },
  { title: 'Competitive exams', folder: 'exams/competitive' },
  { title: 'Aptitude exams', folder: 'exams/aptitude' },
]

function PdfGroup({ title, items, rotateOffset = 0 }) {
  return (
    <section>
      <h2 className="text-3xl">{title}</h2>
      <div className="mt-6 grid sm:grid-cols-2 gap-5">
        {items.map((item, index) => (
          <Card
            key={item.folder}
            tone="postit"
            rotate={(index + rotateOffset) % 2 === 0 ? '-rotate-1' : 'rotate-1'}
            className="h-full"
          >
            <h3 className="text-2xl">{item.title}</h3>
            <p className="mt-3 text-pencil/70">
              Handwritten notes and solved examples will appear here.
            </p>
            <p className="mt-4 text-sm text-pencil/50">Folder: /public/pdfs/{item.folder}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default function HandwrittenPdfs() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SEO
        title="Handwritten Maths PDFs | Brain Hacks Math"
        description="Browse handwritten mental maths PDFs organised by topic and exam type."
        path="/handwritten-pdfs"
      />
      <h1 className="text-4xl md:text-5xl -rotate-1">Handwritten maths PDFs</h1>
      <p className="mt-3 text-lg text-pencil/70 max-w-[58ch]">
        Topic-wise and exam-wise notes, built one useful page at a time.
      </p>

      <div className="mt-14 space-y-16">
        <PdfGroup title="By topic" items={topicSheets} />
        <PdfGroup title="By exam" items={examSheets} rotateOffset={1} />
      </div>
    </div>
  )
}