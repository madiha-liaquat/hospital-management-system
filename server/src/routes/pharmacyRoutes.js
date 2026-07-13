const router = require('express').Router()
const {
  getAllMedicines, getMedicine, createMedicine, updateMedicine, deleteMedicine,
  getAllSales, createSale,
} = require('../controllers/pharmacyController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/medicines',     getAllMedicines)
router.post('/medicines',    createMedicine)
router.get('/medicines/:id', getMedicine)
router.put('/medicines/:id', updateMedicine)
router.delete('/medicines/:id', deleteMedicine)

router.get('/sales',  getAllSales)
router.post('/sales', createSale)

module.exports = router
