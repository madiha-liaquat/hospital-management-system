const router = require('express').Router()
const { getAllAppointments, getAppointment, createAppointment, updateAppointment, deleteAppointment } = require('../controllers/appointmentController')
const { protect } = require('../middleware/authMiddleware')

// TEMPORARY: auth disabled until the Auth module is implemented.
// Re-enable this line once login/JWT is working: router.use(protect)
// router.use(protect)

router.get('/',     getAllAppointments)
router.post('/',    createAppointment)
router.get('/:id',  getAppointment)
router.put('/:id',  updateAppointment)
router.delete('/:id', deleteAppointment)

module.exports = router
