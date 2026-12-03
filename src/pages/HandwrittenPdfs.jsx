import Card from '../components/ui/Card.jsx'
import SEO from '../components/SEO.jsx'
import { handwrittenPdfs } from '../data/resources.js'

export default function HandwrittenPdfs() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SEO
        title="Handwritten Maths PDFs | Learn Beyond Books"
        description="Browse handwritten mental maths PDFs organised by topic and exam type."
        path="/handwritten-pdfs"
      />
      <h1 className="text-4xl md:text-5xl -rotate-1">Handwritten maths PDFs</h1>
      <p className="mt-3 text-lg text-pencil/70 max-w-[58ch]">
        Topic-wise and exam-wise notes, built one useful page at a time.
      </p>

      {handwrittenPdfs.length > 0 ? (
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {handwrittenPdfs.map((pdf, index) => (
            <Card key={pdf.file} tone="postit" rotate={index % 2 === 0 ? '-rotate-1' : 'rotate-1'} className="h-full">
              <p className="text-sm text-pencil/60">{pdf.group}</p>
              <h2 className="mt-2 text-2xl">{pdf.title}</h2>
              <a href={pdf.file} target="_blank" rel="noreferrer" className="mt-5 inline-block underline decoration-wavy underline-offset-4">
                Open handwritten PDF →
              </a>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="mt-12 text-center" decoration="tape">
          <h2 className="text-2xl">Handwritten PDFs are coming soon</h2>
          <p className="mt-3 text-pencil/70">Add your first PDF to the resource list when it is ready.</p>
        </Card>
      )}
    </div>
  )
}