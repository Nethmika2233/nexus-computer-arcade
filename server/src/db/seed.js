import bcrypt from 'bcryptjs'
import { db } from './index.js'

const CATEGORIES = [
  { id: 'gaming-pc', label: 'Gaming PCs' },
  { id: 'refurbished', label: 'Refurbished & Budget' },
  { id: 'laptop', label: 'Laptops' },
  { id: 'parts', label: 'Parts & Accessories' },
]

const u = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?w=800&q=80&fm=jpg&fit=crop&auto=format`

const PRODUCTS = [
  {
    id: 'gpc-01', name: 'Vanguard RTX Gaming Rig', category: 'gaming-pc', price: 658500, badge: 'Best Seller',
    specs: { CPU: 'Intel Core i7-14700F', GPU: 'RTX 4070 Super 12GB', RAM: '32GB DDR5', Storage: '1TB NVMe SSD' },
    description: 'A balanced 1440p powerhouse for competitive gaming and streaming, assembled and stress-tested in-house.',
    stock: 6, image: u('1756576630180-653cbd594433'),
  },
  {
    id: 'gpc-02', name: 'Apex Titan Extreme', category: 'gaming-pc', price: 1080500, badge: 'Flagship',
    specs: { CPU: 'AMD Ryzen 9 7950X3D', GPU: 'RTX 4080 Super 16GB', RAM: '64GB DDR5', Storage: '2TB NVMe SSD' },
    description: 'No-compromise 4K gaming and creator rig with best-in-class thermals and a tempered-glass hex-panel case.',
    stock: 3, image: u('1658673640999-fd012da64ba4'),
  },
  {
    id: 'gpc-03', name: 'Nexus Starter Frag Box', category: 'gaming-pc', price: 396500, badge: 'Student Pick',
    specs: { CPU: 'Intel Core i5-13400F', GPU: 'RTX 4060 8GB', RAM: '16GB DDR4', Storage: '512GB NVMe SSD' },
    description: 'Entry-level esports build tuned for 1080p high-refresh gaming on a student budget.',
    stock: 12, image: u('1597872200969-2b65d56bd16b'),
  },
  {
    id: 'ref-01', name: 'Refurb Office Tower i5 Gen', category: 'refurbished', price: 89500, badge: 'Grade A',
    specs: { CPU: 'Intel Core i5-9500', GPU: 'Intel UHD 630', RAM: '8GB DDR4', Storage: '256GB SSD' },
    description: 'Certified refurbished ex-corporate tower, wiped, tested and re-imaged with a 12-month warranty.',
    stock: 20, image: u('1660855551570-dd44e0ab800c'),
  },
  {
    id: 'ref-02', name: 'Budget Study Desktop', category: 'refurbished', price: 59500, badge: 'Great Value',
    specs: { CPU: 'Intel Core i3-8100', GPU: 'Intel UHD 630', RAM: '8GB DDR4', Storage: '128GB SSD' },
    description: 'Perfect for browsing, assignments and video calls — quiet, compact and reliable.',
    stock: 15, image: u('1760708825878-9e7ecf31565a'),
  },
  {
    id: 'ref-03', name: 'Refurb SFF Mini PC', category: 'refurbished', price: 69500, badge: 'Compact',
    specs: { CPU: 'Intel Core i5-7500T', GPU: 'Intel HD 630', RAM: '8GB DDR4', Storage: '256GB SSD' },
    description: 'Small-form-factor refurbished unit, ideal for dorm rooms and small desks.',
    stock: 10, image: u('1738245494097-9b1e3971c3eb'),
  },
  {
    id: 'lap-01', name: 'Nexus StudyBook 14', category: 'laptop', price: 249500, badge: 'Student Pick',
    specs: { CPU: 'Intel Core i5-1335U', GPU: 'Intel Iris Xe', RAM: '16GB LPDDR5', Storage: '512GB NVMe SSD' },
    description: 'Light, long battery life, and fast enough for IDEs, research and lecture note-taking.',
    stock: 18, image: u('1752223638233-4c9545333f89'),
  },
  {
    id: 'lap-02', name: 'Nexus ProWork 15 SMB', category: 'laptop', price: 399500, badge: 'Business',
    specs: { CPU: 'AMD Ryzen 7 7735U', GPU: 'AMD Radeon 680M', RAM: '32GB DDR5', Storage: '1TB NVMe SSD' },
    description: 'Built for small business fleets — TPM 2.0, spill-resistant keyboard, 3-year onsite warranty option.',
    stock: 9, image: u('1568052289438-e65932adc96b'),
  },
  {
    id: 'lap-03', name: 'Nexus Creator 16 RTX', category: 'laptop', price: 549500, badge: 'Creator',
    specs: { CPU: 'Intel Core i7-13700H', GPU: 'RTX 4060 8GB', RAM: '32GB DDR5', Storage: '1TB NVMe SSD' },
    description: 'Colour-accurate 16" display and RTX horsepower for gaming, editing and CAD on the go.',
    stock: 7, image: u('1656639969809-ebc544c96955'),
  },
  {
    id: 'part-01', name: 'RTX 4070 Super 12GB GPU', category: 'parts', price: 235000, badge: null,
    specs: { Interface: 'PCIe 4.0 x16', Memory: '12GB GDDR6X', 'Boost Clock': '2.48GHz', TDP: '220W' },
    description: 'Upgrade drop-in for 1440p gaming rigs. Triple-fan cooling with hex-vented shroud.',
    stock: 14, image: u('1520520688967-7bdc16e77dc2'),
  },
  {
    id: 'part-02', name: '32GB DDR5-6000 RAM Kit', category: 'parts', price: 125000, badge: null,
    specs: { Capacity: '2x16GB', Speed: 'DDR5-6000', Latency: 'CL30', Voltage: '1.35V' },
    description: 'Tight-timing dual-channel kit for gaming and multitasking builds.',
    stock: 40, image: u('1604590003050-14c5b8521015'),
  },
  {
    id: 'part-03', name: '2TB NVMe Gen4 SSD', category: 'parts', price: 80000, badge: null,
    specs: { Interface: 'PCIe Gen4 x4', Read: '7000MB/s', Write: '6500MB/s', Form: 'M.2 2280' },
    description: 'Blazing fast storage upgrade for gaming loads and large asset libraries.',
    stock: 25, image: 'https://images.pexels.com/photos/5222605/pexels-photo-5222605.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'part-04', name: 'Hex-Flow ATX Case', category: 'parts', price: 33000, badge: null,
    specs: { Form: 'Mid-Tower ATX', Fans: '4x120mm included', Front: 'Mesh airflow', Panel: 'Tempered glass' },
    description: 'Signature honeycomb-vented case with tool-less panels and cable-management channel.',
    stock: 22, image: u('1760708825878-9e7ecf31565a'),
  },
  {
    id: 'part-05', name: '750W 80+ Gold PSU', category: 'parts', price: 28000, badge: null,
    specs: { Wattage: '750W', Efficiency: '80+ Gold', Modular: 'Fully Modular', Warranty: '7 years' },
    description: 'Reliable, quiet, fully-modular power for mid-to-high-end builds.',
    stock: 30, image: 'https://images.pexels.com/photos/11708856/pexels-photo-11708856.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'part-06', name: 'RGB Mechanical Keyboard', category: 'parts', price: 16000, badge: null,
    specs: { Switches: 'Hot-swappable', Layout: 'TKL', Backlight: 'Per-key RGB', Connection: 'USB-C wired' },
    description: 'Snappy tactile switches with a compact tenkeyless layout for desk space savings.',
    stock: 35, image: u('1756388371735-cc845c578200'),
  },
]

const BUILD_OPTIONS = [
  { id: 'cpu-i5', step: 'cpu', name: 'Intel Core i5-13400F', price: 68000, tier: 'Value' },
  { id: 'cpu-i7', step: 'cpu', name: 'Intel Core i7-14700F', price: 115000, tier: 'Performance' },
  { id: 'cpu-i9', step: 'cpu', name: 'Intel Core i9-14900K', price: 190000, tier: 'Enthusiast' },
  { id: 'cpu-r5', step: 'cpu', name: 'AMD Ryzen 5 7600', price: 70000, tier: 'Value' },
  { id: 'cpu-r7', step: 'cpu', name: 'AMD Ryzen 7 7800X3D', price: 118000, tier: 'Performance' },
  { id: 'cpu-r9', step: 'cpu', name: 'AMD Ryzen 9 7950X3D', price: 195000, tier: 'Enthusiast' },
  { id: 'gpu-4060', step: 'gpu', name: 'RTX 4060 8GB', price: 130000, tier: 'Value' },
  { id: 'gpu-4070s', step: 'gpu', name: 'RTX 4070 Super 12GB', price: 235000, tier: 'Performance' },
  { id: 'gpu-4080s', step: 'gpu', name: 'RTX 4080 Super 16GB', price: 425000, tier: 'Enthusiast' },
  { id: 'gpu-7700xt', step: 'gpu', name: 'AMD Radeon RX 7700 XT 12GB', price: 175000, tier: 'Performance' },
  { id: 'gpu-none', step: 'gpu', name: 'No Dedicated GPU (iGPU only)', price: 0, tier: 'Budget' },
  { id: 'ram-16', step: 'ram', name: '16GB DDR5-5600 (2x8GB)', price: 65000, tier: 'Value' },
  { id: 'ram-32', step: 'ram', name: '32GB DDR5-6000 (2x16GB)', price: 125000, tier: 'Performance' },
  { id: 'ram-64', step: 'ram', name: '64GB DDR5-6000 (2x32GB)', price: 240000, tier: 'Enthusiast' },
  { id: 'stor-512', step: 'storage', name: '512GB NVMe Gen4 SSD', price: 30000, tier: 'Value' },
  { id: 'stor-1tb', step: 'storage', name: '1TB NVMe Gen4 SSD', price: 55000, tier: 'Performance' },
  { id: 'stor-2tb', step: 'storage', name: '2TB NVMe Gen4 SSD', price: 80000, tier: 'Enthusiast' },
  { id: 'stor-1tb2', step: 'storage', name: '1TB + 1TB NVMe Dual Drive', price: 110000, tier: 'Enthusiast' },
  { id: 'case-hex', step: 'case', name: 'Hex-Flow ATX Mesh Case', price: 33000, tier: 'Standard' },
  { id: 'case-hexrgb', step: 'case', name: 'Hex-Flow RGB Tempered Glass Case', price: 45000, tier: 'Premium' },
  { id: 'case-itx', step: 'case', name: 'Compact Mini-ITX Case', price: 38000, tier: 'Small Form Factor' },
]

const REPAIR_SERVICES = [
  { id: 'diag', name: 'Diagnostic & Health Check', price: 2500, duration: '30-45 min', note: 'Waived if you proceed with a repair' },
  { id: 'os-reinstall', name: 'OS Reinstall / Refresh', price: 4500, duration: '1-2 hrs', note: 'Includes driver setup' },
  { id: 'virus-removal', name: 'Virus & Malware Removal', price: 5500, duration: '1-3 hrs', note: 'Includes security hardening' },
  { id: 'screen-repair', name: 'Laptop Screen Replacement (labour)', price: 6500, duration: 'Same day', note: 'Panel priced separately by model' },
  { id: 'liquid-damage', name: 'Liquid Damage Recovery', price: 8500, duration: '2-4 days', note: 'No-fix, reduced-fee policy' },
  { id: 'ram-ssd-upgrade', name: 'RAM / SSD Upgrade & Install', price: 2000, duration: '30-60 min', note: 'Parts priced separately' },
  { id: 'thermal-repaste', name: 'Thermal Repaste & Dust Clean', price: 3000, duration: '45-60 min', note: 'Recommended yearly for gaming rigs' },
  { id: 'custom-build-assembly', name: 'Custom Build Assembly Labour', price: 6000, duration: '2-3 hrs', note: 'Included free with Nexus part bundles' },
]

const CONTRACT_TIERS = [
  {
    id: 'starter', name: 'Starter SMB', price: 15000, period: 'per month', seats: 'Up to 5 devices', featured: false,
    features: ['Business-hours remote support', '4-hour response time', 'Quarterly health check', 'Discounted on-site call-out'],
  },
  {
    id: 'growth', name: 'Growth SMB', price: 45000, period: 'per month', seats: 'Up to 15 devices', featured: true,
    features: ['Extended-hours remote support', '2-hour response time', 'Monthly health check', '2 free on-site visits / month', 'Priority parts ordering'],
  },
  {
    id: 'enterprise', name: 'Enterprise SMB', price: 120000, period: 'per month', seats: 'Up to 40 devices', featured: false,
    features: ['24/7 priority remote support', '1-hour response time', 'Monthly on-site visits', 'Dedicated account manager', 'Free loaner devices during repair'],
  },
]

const TRADE_IN_DEVICES = [
  { id: 'gaming-desktop', name: 'Gaming Desktop', baseValue: 150000 },
  { id: 'office-desktop', name: 'Office / Home Desktop', baseValue: 40000 },
  { id: 'gaming-laptop', name: 'Gaming Laptop', baseValue: 165000 },
  { id: 'ultrabook', name: 'Ultrabook / Student Laptop', baseValue: 80000 },
  { id: 'gpu', name: 'Graphics Card', baseValue: 90000 },
  { id: 'monitor', name: 'Monitor', baseValue: 18000 },
]

const TRADE_IN_CONDITIONS = [
  { id: 'excellent', name: 'Excellent — like new, no marks', multiplier: 0.85 },
  { id: 'good', name: 'Good — light wear, fully working', multiplier: 0.65 },
  { id: 'fair', name: 'Fair — visible wear, works fine', multiplier: 0.4 },
  { id: 'poor', name: 'Poor — heavy wear or minor faults', multiplier: 0.2 },
]

const TRADE_IN_AGE_FACTORS = [
  { id: 'under1', name: 'Under 1 year old', multiplier: 1 },
  { id: '1to2', name: '1-2 years old', multiplier: 0.85 },
  { id: '2to4', name: '2-4 years old', multiplier: 0.65 },
  { id: 'over4', name: 'Over 4 years old', multiplier: 0.4 },
]

export function seedIfEmpty() {
  const { count } = db.prepare('SELECT COUNT(*) as count FROM products').get()
  if (count > 0) return

  const insertCategory = db.prepare('INSERT INTO categories (id, label, sort_order) VALUES (?, ?, ?)')
  CATEGORIES.forEach((c, i) => insertCategory.run(c.id, c.label, i))

  const insertProduct = db.prepare(
    `INSERT INTO products (id, name, category, price, cost, badge, description, stock, specs_json, image_url, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
  PRODUCTS.forEach((p, i) => {
    // Approximate wholesale cost at ~70% of retail price (~30% margin)
    const cost = Math.round((p.price * 0.7) / 500) * 500
    insertProduct.run(p.id, p.name, p.category, p.price, cost, p.badge, p.description, p.stock, JSON.stringify(p.specs), p.image, i)
  })

  const insertBuildOption = db.prepare(
    'INSERT INTO build_options (id, step, name, price, tier, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
  )
  BUILD_OPTIONS.forEach((o, i) => insertBuildOption.run(o.id, o.step, o.name, o.price, o.tier, i))

  const insertRepair = db.prepare(
    'INSERT INTO repair_services (id, name, price, duration, note, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
  )
  REPAIR_SERVICES.forEach((r, i) => insertRepair.run(r.id, r.name, r.price, r.duration, r.note, i))

  const insertTier = db.prepare(
    `INSERT INTO contract_tiers (id, name, price, period, seats, features_json, featured, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  )
  CONTRACT_TIERS.forEach((t, i) =>
    insertTier.run(t.id, t.name, t.price, t.period, t.seats, JSON.stringify(t.features), t.featured ? 1 : 0, i),
  )

  const insertDevice = db.prepare('INSERT INTO trade_in_devices (id, name, base_value, sort_order) VALUES (?, ?, ?, ?)')
  TRADE_IN_DEVICES.forEach((d, i) => insertDevice.run(d.id, d.name, d.baseValue, i))

  const insertCondition = db.prepare('INSERT INTO trade_in_conditions (id, name, multiplier, sort_order) VALUES (?, ?, ?, ?)')
  TRADE_IN_CONDITIONS.forEach((c, i) => insertCondition.run(c.id, c.name, c.multiplier, i))

  const insertAgeFactor = db.prepare('INSERT INTO trade_in_age_factors (id, name, multiplier, sort_order) VALUES (?, ?, ?, ?)')
  TRADE_IN_AGE_FACTORS.forEach((a, i) => insertAgeFactor.run(a.id, a.name, a.multiplier, i))

  const insertSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)')
  insertSetting.run('BASE_BUILD_FEE', '95000')

  console.log('Database seeded with catalog data.')
}

// Hardcoded staff logins — sellers can only otherwise be created by an admin
// via /api/admin/sellers; admin accounts are fixed and not self-registerable.
const HARDCODED_ACCOUNTS = [
  { name: 'Nexus Admin', email: 'admin@nexus.lk', password: 'admin123', role: 'admin' },
  { name: 'Nexus Seller', email: 'seller@nexus.lk', password: 'seller123', role: 'seller' },
]

export function seedStaffAccounts() {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?')
  const insert = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')

  HARDCODED_ACCOUNTS.forEach((account) => {
    if (existing.get(account.email)) return
    const passwordHash = bcrypt.hashSync(account.password, 10)
    insert.run(account.name, account.email, passwordHash, account.role)
    console.log(`Seeded hardcoded ${account.role} account: ${account.email}`)
  })
}
