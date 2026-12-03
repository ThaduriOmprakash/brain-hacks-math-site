import SEO from '../components/SEO.jsx'

export default function RefundPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <SEO
        title="Refund Policy | Learn Beyond Books"
        description="Review the refund and cancellation policy for Learn Beyond Books digital products."
        path="/refund-policy"
      />
      <h1 className="text-4xl md:text-5xl -rotate-1">Refund Policy</h1>
      <p className="mt-3 text-pencil/60">Last updated: December 3, 2026</p>

      <div className="mt-8 space-y-6 text-lg leading-relaxed text-pencil/90">
        <section>
          <h2 className="text-2xl">Digital product purchases</h2>
          <p className="mt-2">Digital products are delivered electronically and may be available for immediate download after successful payment verification.</p>
        </section>
        <section>
          <h2 className="text-2xl">Refund requests</h2>
          <p className="mt-2">If a file is incorrect, corrupted, incomplete or not as described, contact us within 7 days of purchase with your order number and a description of the issue. We will first offer replacement or correction of the digital file.</p>
        </section>
        <section>
          <h2 className="text-2xl">When refunds may not apply</h2>
          <p className="mt-2">Refunds may not be available for completed downloads, change of mind, failure to read product details, or issues caused by an unsupported device or software. A refund will not be considered abuse of the content or used only to obtain a free copy.</p>
        </section>
        <section>
          <h2 className="text-2xl">How to request help</h2>
          <p className="mt-2">Email <a className="underline underline-offset-4" href="mailto:hello@learnbeyondbooks.com">hello@learnbeyondbooks.com</a> with the product name, payment ID and order date.</p>
        </section>
      </div>
    </div>
  )
}
