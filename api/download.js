import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

function sign(value, secret) {
  return crypto.createHmac('sha256', secret).update(value).digest('base64url')
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })

  const tokenSecret = process.env.DOWNLOAD_TOKEN_SECRET
  if (!tokenSecret) return res.status(500).json({ error: 'Download configuration is incomplete' })

  const token = req.query?.token || req.url?.split('/').pop()?.split('?')[0]
  if (!token) return res.status(400).json({ error: 'Missing download token' })

  const separator = token.lastIndexOf('.')
  if (separator < 1) return res.status(400).json({ error: 'Invalid download token' })

  const payload = token.slice(0, separator)
  const signature = token.slice(separator + 1)
  const expected = sign(payload, tokenSecret)

  if (signature.length !== expected.length) return res.status(403).json({ error: 'Invalid download token' })
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return res.status(403).json({ error: 'Invalid download token' })
  }

  let data
  try {
    data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
  } catch {
    return res.status(400).json({ error: 'Invalid download token payload' })
  }

  if (!data.exp || data.exp < Date.now()) return res.status(403).json({ error: 'Download link has expired' })

  const safeFilename = path.basename(data.file || '')
  if (!safeFilename || safeFilename !== data.file) return res.status(400).json({ error: 'Invalid file' })

  const filePath = path.join(process.cwd(), 'private-products', safeFilename)
  let file
  try {
    file = await fs.readFile(filePath)
  } catch {
    return res.status(404).json({ error: 'Purchased file is not available yet' })
  }

  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader('Content-Disposition', `attachment; filename="${safeFilename}"`)
  res.setHeader('Cache-Control', 'private, no-store')
  return res.status(200).send(file)
}
