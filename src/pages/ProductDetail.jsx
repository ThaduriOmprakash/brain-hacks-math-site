import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import SEO from '../components/SEO.jsx'
import { findProduct } from '../data/products.js'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = findProduct(slug)

  const [paymentStatus, setPaymentStatus] = useState('idle')
  const [downloadUrl, setDownloadUrl] = useState('')

  async function startCheckout() {
    if (!product) return
    setPaymentStatus('loading')

    try {
      const orderResponse = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productSlug: product.slug }),
      })
      const order = await orderResponse.json()
      if (!orderResponse.ok) throw new Error(order.error || 'Could not start checkout')

      if (!window.Razorpay) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script')
          script.src = 'https://checkout.razorpay.com/v1/checkout.js'
          script.onload = resolve
          script.onerror = () => reject(new Error('Could not load Razorpay'))
          document.body.appendChild(script)
        })
      }

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Learn Beyond Books',
        description: product.title,
        order_id: order.orderId,
        handler: async (payment) => {
          setPaymentStatus('verifying')
          const verifyResponse = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...payment, productSlug: product.slug }),
          })
          const verified = await verifyResponse.json()
          if (!verifyResponse.ok) throw new Error(verified.error || 'Payment verification failed')
          setDownloadUrl(verified.downloadUrl)
          setPaymentStatus('success')
        },
        modal: { ondismiss: () => setPaymentStatus('idle') },
        theme: { color: '#ff5d73' },
      })
      checkout.open()
    } catch (error) {
      console.error(error)
      setPaymentStatus('error')
    }
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <SEO title="Product Not Found | Learn Beyond Books" description="The requested digital product could not be found." path={`/purchase/${slug}`} />
        <h1 className="text-4xl">Product not found</h1>
        <Button to="/purchase" className="mt-6">Back to store</Button>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SEO
        title={`${product.title} | Learn Beyond Books`}
        description={product.shortDescription}
        path={`/purchase/${product.slug}`}
        image={product.image || '/icons.svg'}
        type="product"
      />

      <Link to="/purchase" className="inline-block mb-8 text-pencil/70 underline decoration-wavy underline-offset-4">
        ← Back to all products
      </Link>

      <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <Card tone={product.accent} rotate="-rotate-1" decoration="tack" className="md:min-h-[430px] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <Badge tone="white">{product.category}</Badge>
            <span className="rounded-wobbly-sm border-2 border-pencil/30 bg-white px-3 py-1 text-sm">{product.badge}</span>
          </div>

          <div className="mt-5 min-h-72 overflow-hidden rounded-wobbly-md border-2 border-pencil/40 bg-white">
            {product.image ? (
              <img
                src={product.image}
                alt={`${product.title} cover`}
                className="h-full min-h-72 w-full object-cover"
              />
            ) : (
              <div className="grid min-h-72 place-items-center text-center">
                <p className="font-heading text-3xl text-pencil/60">Add product image</p>
              </div>
            )}
          </div>
        </Card>

        <div>
          <h1 className="text-4xl md:text-5xl -rotate-1">{product.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-pencil/70">{product.shortDescription}</p>

          <Card className="mt-7">
            <p className="text-sm text-pencil/50">Digital product</p>
            <div className="mt-2 flex items-end gap-3">
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-base text-pencil/50 line-through">₹{product.originalPrice}</span>
              )}
              <span className="font-heading text-5xl text-ballpoint">₹{product.price}</span>
            </div>
            <Button
              onClick={startCheckout}
              className="mt-6 w-full"
              disabled={paymentStatus === 'loading' || paymentStatus === 'verifying'}
            >
              {paymentStatus === 'loading'
                ? 'Preparing checkout...'
                : paymentStatus === 'verifying'
                  ? 'Verifying payment...'
                  : 'Buy now'}
            </Button>
            {paymentStatus === 'success' && downloadUrl && (
              <a
                href={downloadUrl}
                className="mt-4 inline-flex w-full items-center justify-center border-2 border-pencil bg-postit px-4 py-3 font-heading text-xl"
              >
                Download your purchase
              </a>
            )}
            {paymentStatus === 'error' && (
              <p className="mt-3 text-center text-sm text-marker">Checkout could not be started. Please try again.</p>
            )}
            <p className="mt-3 text-center text-xs text-pencil/50">
              Secure Razorpay checkout · Download available after payment verification
            </p>
          </Card>
        </div>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-[1.25fr_0.75fr]">
        <section>
          <h2 className="text-3xl">About this product</h2>
          <p className="mt-4 text-lg leading-relaxed text-pencil/75">{product.description}</p>

          <h3 className="mt-8 text-2xl">What you'll learn</h3>
          <ul className="mt-4 space-y-3">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-pencil bg-postit text-sm">✓</span>
                <span className="text-pencil/80">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <Card tone="postit" rotate="rotate-1">
          <h3 className="text-2xl">Package includes</h3>
          <ul className="mt-4 space-y-3 text-pencil/80">
            {product.includes.map((item) => (
              <li key={item} className="border-b-2 border-dashed border-pencil/15 pb-3">{item}</li>
            ))}
          </ul>

          <h3 className="mt-7 text-xl">Ideal for</h3>
          <p className="mt-2 text-sm leading-relaxed text-pencil/70">{product.suitableFor}</p>
        </Card>
      </div>
    </div>
  )
}
