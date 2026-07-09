const router = require('express').Router()
const { getAllBills, getBill, createBill, updateBill, deleteBill } = require('../controllers/billingController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect)
router.get('/',       getAllBills)
router.post('/',      createBill)
router.get('/:id',    getBill)
router.put('/:id',    updateBill)
router.delete('/:id', deleteBill)

module.exports = router
