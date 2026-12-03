import crypto from 'node:crypto'

const products = {
  'mental-maths-workbook': { file: 'mental-maths-workbook.pdf' },
  'science-concept-notes': { file: 'science-concept-notes.pdf' },
  'exam-maths-speed-kit': { file: 'exam-maths-speed-kit.pdf' },
  'study-planner-pack': { file: 'study-planner-pack.pdf' },
}

function sign(value, secret) {
  return crypto.createHmac('sha256', secret).update(value).digest('base64url')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, productSlug } = req.body || {}
  const secret = process.env.RAZORPAY_KEY_SECRET
  const tokenSecret = process.env.DOWNLOAD_TOKEN_SECRET
  const product = products[productSlug]

  if (!secret || !tokenSecret) return res.status(500).json({ error: 'Payment configuration is incomplete' })
  if (!product || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'Invalid payment verification request' })
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex')

  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpay_signature))) {
    return res.status(400).json({ error: 'Payment signature is invalid' })
  }

  const payload = Buffer.from(JSON.stringify({
    productSlug,
    file: product.file,
    paymentId: razorpay_payment_id,
    exp: Date.now() + 30 * 60 * 1000,
  })).toString('base64url')

  const token = `${payload}.${sign(payload, tokenSecret)}`
  return res.status(200).json({ downloadUrl: `/api/download/${token}` })
}
