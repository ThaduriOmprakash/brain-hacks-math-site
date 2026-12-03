const products = {
  'mental-maths-workbook': { amount: 29900, file: 'mental-maths-workbook.pdf' },
  'science-concept-notes': { amount: 39900, file: 'science-concept-notes.pdf' },
  'exam-maths-speed-kit': { amount: 24900, file: 'exam-maths-speed-kit.pdf' },
  'study-planner-pack': { amount: 14900, file: 'study-planner-pack.pdf' },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { productSlug, customerName, customerEmail } = req.body || {}
  const product = products[productSlug]
  if (!product) return res.status(400).json({ error: 'Unknown product' })

  const keyId = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET
  if (!keyId || !keySecret) return res.status(500).json({ error: 'Payment provider is not configured' })

  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: product.amount,
      currency: 'INR',
      receipt: `lbb_${productSlug}_${Date.now()}`,
      notes: { productSlug, customerName: customerName || '', customerEmail: customerEmail || '' },
    }),
  })

  const order = await response.json()
  if (!response.ok) return res.status(502).json({ error: 'Could not create payment order' })

  return res.status(200).json({
    orderId: order.id,
    amount: product.amount,
    currency: 'INR',
    keyId,
    productName: productSlug,
  })
}
