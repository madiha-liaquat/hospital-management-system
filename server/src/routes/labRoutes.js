const router = require('express').Router()
const { getAllLabTests, getLabTest, createLabTest, updateLabTest, deleteLabTest } = require('../controllers/labController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/',       getAllLabTests)
router.post('/',      createLabTest)
router.get('/:id',    getLabTest)
router.put('/:id',    updateLabTest)
router.delete('/:id', deleteLabTest)

module.exports = router
