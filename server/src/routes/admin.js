import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { db } from '../db/index.js'
import { requireAuth, requireRole } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth, requireRole('admin'))

router.get('/overview', (req, res) => {
  const { customers } = db.prepare("SELECT COUNT(*) as customers FROM users WHERE role = 'customer'").get()
  const { sellers } = db.prepare("SELECT COUNT(*) as sellers FROM users WHERE role = 'seller'").get()
  const { orderCount, totalRevenue } = db
    .prepare('SELECT COUNT(*) as orderCount, COALESCE(SUM(total), 0) as totalRevenue FROM orders')
    .get()
  const { productCount } = db.prepare('SELECT COUNT(*) as productCount FROM products').get()
  const { lowStockCount } = db.prepare('SELECT COUNT(*) as lowStockCount FROM products WHERE stock <= 5').get()

  res.json({
    customers,
    sellers,
    orderCount,
    totalRevenue,
    productCount,
    lowStockCount,
  })
})

router.get('/sellers', (req, res) => {
  const rows = db
    .prepare("SELECT id, name, email, created_at FROM users WHERE role = 'seller' ORDER BY created_at DESC")
    .all()
  res.json({ sellers: rows.map((r) => ({ id: r.id, name: r.name, email: r.email, createdAt: r.created_at })) })
})

router.post('/sellers', (req, res) => {
  const { name, email, password } = req.body || {}

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter the seller\'s full name.' })
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters.' })
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase())
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' })
  }

  const passwordHash = bcrypt.hashSync(password, 10)
  const result = db
    .prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'seller')")
    .run(name.trim(), email.toLowerCase(), passwordHash)

  const seller = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json({ seller: { id: seller.id, name: seller.name, email: seller.email, createdAt: seller.created_at } })
})

router.delete('/sellers/:id', (req, res) => {
  const existing = db.prepare("SELECT id FROM users WHERE id = ? AND role = 'seller'").get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Seller not found.' })
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id)
  res.json({ success: true })
})

export default router
