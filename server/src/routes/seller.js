import { Router } from 'express'
import { db } from '../db/index.js'
import { requireAuth, requireRole } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth, requireRole('seller', 'admin'))

function toManagedProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    cost: row.cost,
    badge: row.badge,
    description: row.description,
    stock: row.stock,
    specs: JSON.parse(row.specs_json),
    image: row.image_url,
  }
}

router.get('/products', (req, res) => {
  const rows = db.prepare('SELECT * FROM products ORDER BY sort_order').all()
  res.json({ products: rows.map(toManagedProduct) })
})

router.post('/products', (req, res) => {
  const { id, name, category, price, cost, badge, description, stock, specs, image } = req.body || {}
  if (!id || !name || !category || typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(400).json({ error: 'Missing required product fields.' })
  }
  const existing = db.prepare('SELECT id FROM products WHERE id = ?').get(id)
  if (existing) {
    return res.status(409).json({ error: 'A product with this ID already exists.' })
  }
  const { maxOrder } = db.prepare('SELECT MAX(sort_order) as maxOrder FROM products').get()
  db.prepare(
    `INSERT INTO products (id, name, category, price, cost, badge, description, stock, specs_json, image_url, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(id, name, category, price, cost || 0, badge || null, description || '', stock, JSON.stringify(specs || {}), image || null, (maxOrder ?? -1) + 1)
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(id)
  res.status(201).json({ product: toManagedProduct(row) })
})

router.put('/products/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Product not found.' })

  const { name, category, price, cost, badge, description, stock, specs, image } = req.body || {}
  db.prepare(
    `UPDATE products SET name = ?, category = ?, price = ?, cost = ?, badge = ?, description = ?, stock = ?, specs_json = ?, image_url = ?
     WHERE id = ?`,
  ).run(
    name ?? existing.name,
    category ?? existing.category,
    typeof price === 'number' ? price : existing.price,
    typeof cost === 'number' ? cost : existing.cost,
    badge !== undefined ? badge : existing.badge,
    description ?? existing.description,
    typeof stock === 'number' ? stock : existing.stock,
    specs ? JSON.stringify(specs) : existing.specs_json,
    image !== undefined ? image : existing.image_url,
    req.params.id,
  )
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  res.json({ product: toManagedProduct(row) })
})

router.delete('/products/:id', (req, res) => {
  const existing = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Product not found.' })
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id)
  res.json({ success: true })
})

router.get('/orders', (req, res) => {
  const rows = db
    .prepare(
      `SELECT orders.*, users.name as customer_name, users.email as customer_email
       FROM orders JOIN users ON users.id = orders.user_id
       ORDER BY orders.created_at DESC`,
    )
    .all()
  res.json({
    orders: rows.map((row) => ({
      id: row.reference,
      customerName: row.customer_name,
      customerEmail: row.customer_email,
      items: JSON.parse(row.items_json),
      subtotal: row.subtotal,
      shippingCost: row.shipping_cost,
      vat: row.vat,
      total: row.total,
      status: row.status,
      date: new Date(row.created_at + 'Z').toLocaleDateString('en-LK', { day: 'numeric', month: 'long', year: 'numeric' }),
      timestamp: new Date(row.created_at + 'Z').getTime(),
    })),
  })
})

router.get('/profit-report', (req, res) => {
  const products = db.prepare('SELECT id, price, cost FROM products').all()
  const costById = new Map(products.map((p) => [p.id, p.cost]))

  const orders = db.prepare('SELECT items_json, subtotal, created_at FROM orders').all()

  const monthly = new Map()
  for (const order of orders) {
    const items = JSON.parse(order.items_json)
    const monthKey = order.created_at.slice(0, 7) // YYYY-MM
    if (!monthly.has(monthKey)) {
      monthly.set(monthKey, { month: monthKey, revenue: 0, cost: 0, orders: 0 })
    }
    const bucket = monthly.get(monthKey)
    bucket.orders += 1
    for (const item of items) {
      const revenue = item.price * item.qty
      const unitCost = costById.has(item.id) ? costById.get(item.id) : item.price * 0.7
      bucket.revenue += revenue
      bucket.cost += unitCost * item.qty
    }
  }

  const report = Array.from(monthly.values())
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({ ...m, profit: Math.round(m.revenue - m.cost) }))

  res.json({ report })
})

export default router
