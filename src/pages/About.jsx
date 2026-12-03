import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <SEO
        title="About Learn Beyond Books | Maths and Science Learning"
        description="Learn why Learn Beyond Books exists and how its maths and science lessons are designed for clear, practical learning."
        path="/about"
      />
      <h1 className="text-4xl md:text-5xl -rotate-1">About Learn Beyond Books</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-pencil/80">
        <p>
          Learn Beyond Books is a learning site for people who want to understand maths, science,
          and other subjects with clearer explanations, useful examples, and practical practice.
        </p>
        <p>
          Each lesson breaks a useful pattern into short steps, shows a worked example, and gives
          you a way to practise it. The goal is not to replace a calculator. It is to help you
          estimate, check your work, and recognise numbers more easily.
        </p>
        <p>
          Start with the <Link className="underline underline-offset-4" to="/tricks">math trick series</Link>,
          read the <Link className="underline underline-offset-4" to="/blog">notebook articles</Link>,
          or explore the <Link className="underline underline-offset-4" to="/purchase">digital learning store</Link>.
        </p>
      </div>
    </div>
  )
}
