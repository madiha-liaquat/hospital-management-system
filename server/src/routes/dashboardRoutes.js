const router = require('express').Router()
const { getStats, getCharts } = require('../controllers/dashboardController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/stats',  getStats)
router.get('/charts', getCharts)

module.exports = router
