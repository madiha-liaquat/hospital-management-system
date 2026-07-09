const router = require('express').Router()
const {
  getSettings, updateSettings,
  getAllDepartments, createDepartment, updateDepartment, deleteDepartment,
  getRoles, updateRole,
} = require('../controllers/settingsController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect)
router.get('/',    getSettings)
router.put('/',    updateSettings)

router.get('/departments',       getAllDepartments)
router.post('/departments',      createDepartment)
router.put('/departments/:id',   updateDepartment)
router.delete('/departments/:id', deleteDepartment)

router.get('/roles',     getRoles)
router.put('/roles/:id', updateRole)

module.exports = router
