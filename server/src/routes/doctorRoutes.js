const router = require('express').Router()
const { getAllDoctors, getDoctor, createDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/',     getAllDoctors)
router.post('/',    createDoctor)
router.get('/:id',  getDoctor)
router.put('/:id',  updateDoctor)
router.delete('/:id', deleteDoctor)

module.exports = router
