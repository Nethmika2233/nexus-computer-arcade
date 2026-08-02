import { Router } from 'express'
import { db } from '../db/index.js'

const router = Router()

function toPublicProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    badge: row.badge,
    description: row.description,
    stock: row.stock,
    specs: JSON.parse(row.specs_json),
    image: row.image_url,
  }
}

router.get('/categories', (req, res) => {
  const rows = db.prepare('SELECT * FROM categories ORDER BY sort_order').all()
  res.json({ categories: rows.map((r) => ({ id: r.id, label: r.label })) })
})

router.get('/products', (req, res) => {
  const { category, search } = req.query
  let sql = 'SELECT * FROM products WHERE 1=1'
  const params = []
  if (category && category !== 'all') {
    sql += ' AND category = ?'
    params.push(category)
  }
  if (search) {
    sql += ' AND name LIKE ?'
    params.push(`%${search}%`)
  }
  sql += ' ORDER BY sort_order'
  const rows = db.prepare(sql).all(...params)
  res.json({ products: rows.map(toPublicProduct) })
})

router.get('/products/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  if (!row) return res.status(404).json({ error: 'Product not found.' })
  res.json({ product: toPublicProduct(row) })
})

router.get('/build-options', (req, res) => {
  const rows = db.prepare('SELECT * FROM build_options ORDER BY step, sort_order').all()
  const options = { cpu: [], gpu: [], ram: [], storage: [], case: [] }
  for (const row of rows) {
    options[row.step].push({ id: row.id, name: row.name, price: row.price, tier: row.tier })
  }
  const feeRow = db.prepare("SELECT value FROM settings WHERE key = 'BASE_BUILD_FEE'").get()
  res.json({ options, baseBuildFee: feeRow ? Number(feeRow.value) : 0 })
})

router.get('/services/repairs', (req, res) => {
  const rows = db.prepare('SELECT * FROM repair_services ORDER BY sort_order').all()
  res.json({
    repairs: rows.map((r) => ({ id: r.id, name: r.name, price: r.price, duration: r.duration, note: r.note })),
  })
})

router.get('/services/contracts', (req, res) => {
  const rows = db.prepare('SELECT * FROM contract_tiers ORDER BY sort_order').all()
  res.json({
    tiers: rows.map((t) => ({
      id: t.id,
      name: t.name,
      price: t.price,
      period: t.period,
      seats: t.seats,
      features: JSON.parse(t.features_json),
      featured: !!t.featured,
    })),
  })
})

router.get('/trade-in-options', (req, res) => {
  const devices = db.prepare('SELECT * FROM trade_in_devices ORDER BY sort_order').all()
  const conditions = db.prepare('SELECT * FROM trade_in_conditions ORDER BY sort_order').all()
  const ageFactors = db.prepare('SELECT * FROM trade_in_age_factors ORDER BY sort_order').all()
  res.json({
    deviceTypes: devices.map((d) => ({ id: d.id, name: d.name, baseValue: d.base_value })),
    conditions: conditions.map((c) => ({ id: c.id, name: c.name, multiplier: c.multiplier })),
    ageFactors: ageFactors.map((a) => ({ id: a.id, name: a.name, multiplier: a.multiplier })),
  })
})

export default router
