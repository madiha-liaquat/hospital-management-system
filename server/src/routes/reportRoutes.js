const router = require('express').Router()
const {
  getPatientReport, getRevenueReport, getDoctorReport, getAppointmentReport, getPharmacyReport,
} = require('../controllers/reportController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/patients',     getPatientReport)
router.get('/revenue',      getRevenueReport)
router.get('/doctors',      getDoctorReport)
router.get('/appointments', getAppointmentReport)
router.get('/pharmacy',     getPharmacyReport)

module.exports = router
