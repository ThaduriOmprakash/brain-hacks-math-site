import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import SEO from '../components/SEO.jsx'
import { products } from '../data/products.js'

export default function Purchase() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(products.map((product) => product.category))]
  const visibleProducts = category === 'All'
    ? products
    : products.filter((product) => product.category === category)

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SEO
        title="Digital Learning Products | Learn Beyond Books"
        description="Browse digital maths and science workbooks, notes, exam resources and study planners."
        path="/purchase"
      />

      <Badge className="mb-5">Digital learning store</Badge>
      <h1 className="text-4xl md:text-5xl -rotate-1">Learn more. Practise better.</h1>
      <p className="mt-4 max-w-[58ch] text-lg text-pencil/70">
        Download practical workbooks, revision notes and study tools made for maths and science learners.
      </p>

      <div className="mt-8 flex flex-wrap gap-3" aria-label="Filter products">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-wobbly-sm border-2 border-pencil px-4 py-2 font-body transition-colors ${
              category === item ? 'bg-pencil text-white' : 'bg-white hover:bg-postit'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product, index) => (
          <Card
            key={product.slug}
            tone={product.accent}
            rotate={index % 2 === 0 ? '-rotate-1' : 'rotate-1'}
            className="flex h-full flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <Badge tone="white" className="text-xs">{product.category}</Badge>
              <span className="rounded-wobbly-sm border-2 border-pencil/30 bg-white px-2 py-1 text-xs">
                {product.badge}
              </span>
            </div>

            <div className="my-5 h-48 overflow-hidden rounded-wobbly-md border-2 border-pencil/40 bg-white/50">
              {product.image ? (
                <img
                  src={product.image}
                  alt={`${product.title} cover`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full place-items-center text-center">
                  <p className="font-heading text-2xl text-pencil/60">Add product image</p>
                </div>
              )}
            </div>

            <h2 className="text-2xl">{product.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-pencil/70">
              {product.shortDescription}
            </p>

            <div className="mt-5 flex items-end justify-between gap-3 border-t-2 border-dashed border-pencil/20 pt-4">
              <div>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-pencil/50 line-through">₹{product.originalPrice}</span>
                )}
                <p className="font-heading text-3xl text-ballpoint">₹{product.price}</p>
              </div>
              <Link
                to={`/purchase/${product.slug}`}
                className="inline-flex h-11 items-center rounded-wobbly border-[3px] border-pencil bg-white px-4 text-base shadow-[3px_3px_0px_0px_#2d2d2d] transition-transform hover:-translate-y-0.5"
              >
                View details
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
