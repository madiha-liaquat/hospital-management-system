const router = require('express').Router()
const { getAllIPD, getIPD, createIPD, updateIPD, deleteIPD, getWards } = require('../controllers/ipdController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/wards',  getWards)
router.get('/',       getAllIPD)
router.post('/',      createIPD)
router.get('/:id',    getIPD)
router.put('/:id',    updateIPD)
router.delete('/:id', deleteIPD)

module.exports = router
