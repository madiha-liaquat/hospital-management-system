const router = require('express').Router()
const { getAllOPD, getOPD, createOPD, updateOPD, deleteOPD } = require('../controllers/opdController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/',     getAllOPD)
router.post('/',    createOPD)
router.get('/:id',  getOPD)
router.put('/:id',  updateOPD)
router.delete('/:id', deleteOPD)

module.exports = router
