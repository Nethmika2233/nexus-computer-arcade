import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { seedIfEmpty, seedStaffAccounts } from './db/seed.js'
import authRoutes from './routes/auth.js'
import ordersRoutes from './routes/orders.js'
import catalogRoutes from './routes/catalog.js'
import sellerRoutes from './routes/seller.js'
import adminRoutes from './routes/admin.js'

seedIfEmpty()
seedStaffAccounts()

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/orders', ordersRoutes)
app.use('/api/seller', sellerRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api', catalogRoutes)

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

const port = process.env.API_PORT || 4001
app.listen(port, () => {
  console.log(`Nexus Computer Arcade API listening on http://localhost:${port}`)
})
