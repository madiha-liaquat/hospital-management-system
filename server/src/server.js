const express = require('express')
const cors    = require('cors')
require('dotenv').config()

const authRoutes        = require('./routes/authRoutes')
const dashboardRoutes    = require('./routes/dashboardRoutes')
const patientRoutes     = require('./routes/patientRoutes')
const doctorRoutes      = require('./routes/doctorRoutes')
const appointmentRoutes = require('./routes/appointmentRoutes')
const opdRoutes         = require('./routes/opdRoutes')
const ipdRoutes         = require('./routes/ipdRoutes')
const pharmacyRoutes    = require('./routes/pharmacyRoutes')
const labRoutes         = require('./routes/labRoutes')
const billingRoutes     = require('./routes/billingRoutes')
const reportRoutes      = require('./routes/reportRoutes')
const settingsRoutes    = require('./routes/settingsRoutes')
const errorHandler      = require('./middleware/errorHandler')
const { testConnection } = require('./config/db')

const app  = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Hospital Management API is running', timestamp: new Date().toISOString() })
})

// Routes
app.use('/api/auth',         authRoutes)
app.use('/api/dashboard',    dashboardRoutes)
app.use('/api/patients',     patientRoutes)
app.use('/api/doctors',      doctorRoutes)
app.use('/api/appointments', appointmentRoutes)
app.use('/api/opd',          opdRoutes)
app.use('/api/ipd',          ipdRoutes)
app.use('/api/pharmacy',     pharmacyRoutes)
app.use('/api/lab-tests',    labRoutes)
app.use('/api/billing',      billingRoutes)
app.use('/api/reports',      reportRoutes)
app.use('/api/settings',     settingsRoutes)

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` })
})

// Global error handler
app.use(errorHandler)

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
  await testConnection()
})

module.exports = app
