const router = require('express').Router()
const { getAllLabTests, getLabTest, createLabTest, updateLabTest, deleteLabTest } = require('../controllers/labController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect)
router.get('/',       getAllLabTests)
router.post('/',      createLabTest)
router.get('/:id',    getLabTest)
router.put('/:id',    updateLabTest)
router.delete('/:id', deleteLabTest)

module.exports = router
