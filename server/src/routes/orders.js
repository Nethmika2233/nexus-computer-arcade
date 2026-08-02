import { Router } from 'express'
import { db } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

function generateReference() {
  const stamp = Date.now().toString(36).toUpperCase()
  const rand = Math.floor(Math.random() * 9000 + 1000)
  return `NCA-${stamp}-${rand}`
}

function toPublicOrder(row) {
  return {
    id: row.reference,
    items: JSON.parse(row.items_json),
    subtotal: row.subtotal,
    shippingCost: row.shipping_cost,
    vat: row.vat,
    total: row.total,
    shipping: JSON.parse(row.shipping_json),
    status: row.status,
    date: new Date(row.created_at + 'Z').toLocaleDateString('en-LK', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    timestamp: new Date(row.created_at + 'Z').getTime(),
  }
}

// Called internally after a PayPal capture succeeds (see routes/paypal.js)
export function createOrderRecord({ userId, items, subtotal, shippingCost, vat, total, shipping, paypalOrderId }) {
  const reference = generateReference()
  db.prepare(
    `INSERT INTO orders (reference, user_id, items_json, subtotal, shipping_cost, vat, total, shipping_json, paypal_order_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    reference,
    userId,
    JSON.stringify(items),
    subtotal,
    shippingCost,
    vat,
    total,
    JSON.stringify(shipping),
    paypalOrderId || null,
  )
  return db.prepare('SELECT * FROM orders WHERE reference = ?').get(reference)
}

router.post('/', requireAuth, (req, res) => {
  const { items, subtotal, shippingCost, vat, total, shipping } = req.body || {}
  if (!Array.isArray(items) || items.length === 0 || typeof total !== 'number') {
    return res.status(400).json({ error: 'Invalid order payload.' })
  }
  const row = createOrderRecord({ userId: req.userId, items, subtotal, shippingCost, vat, total, shipping })
  res.status(201).json({ order: toPublicOrder(row) })
})

router.get('/mine', requireAuth, (req, res) => {
  const rows = db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC')
    .all(req.userId)
  res.json({ orders: rows.map(toPublicOrder) })
})

router.get('/ref/:reference', requireAuth, (req, res) => {
  const row = db
    .prepare('SELECT * FROM orders WHERE reference = ? AND user_id = ?')
    .get(req.params.reference, req.userId)
  if (!row) return res.status(404).json({ error: 'Order not found.' })
  res.json({ order: toPublicOrder(row) })
})

export default router
