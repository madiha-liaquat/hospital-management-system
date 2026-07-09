const router = require('express').Router()
const { getStats, getCharts } = require('../controllers/dashboardController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect)
router.get('/stats',  getStats)
router.get('/charts', getCharts)

module.exports = router
