const router = require('express').Router()
const { getAllOPD, getOPD, createOPD, updateOPD, deleteOPD } = require('../controllers/opdController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect)
router.get('/',     getAllOPD)
router.post('/',    createOPD)
router.get('/:id',  getOPD)
router.put('/:id',  updateOPD)
router.delete('/:id', deleteOPD)

module.exports = router
