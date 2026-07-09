const router = require('express').Router()
const { getAllPatients, getPatient, createPatient, updatePatient, deletePatient } = require('../controllers/patientController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/',     getAllPatients)
router.post('/',    createPatient)
router.get('/:id',  getPatient)
router.put('/:id',  updatePatient)
router.delete('/:id', deletePatient) 

module.exports = router