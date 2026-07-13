const { IPD, Ward, Patient, Doctor } = require('../models')

const includeRelations = [
  { model: Patient, as: 'patient', attributes: ['id', 'name'] },
  { model: Doctor,  as: 'doctor',  attributes: ['id', 'name'] },
  { model: Ward,    as: 'ward' },
]

// GET /api/ipd
const getAllIPD = async (req, res, next) => {
  try {
    const admissions = await IPD.findAll({ include: includeRelations, order: [['admissionDate', 'DESC']] })
    res.json({ success: true, count: admissions.length, data: admissions })
  } catch (err) { next(err) }
}

// GET /api/ipd/:id
const getIPD = async (req, res, next) => {
  try {
    const admission = await IPD.findByPk(req.params.id, { include: includeRelations })
    if (!admission) return res.status(404).json({ success: false, message: 'IPD admission not found' })
    res.json({ success: true, data: admission })
  } catch (err) { next(err) }
}

// POST /api/ipd — admit a patient, marks the chosen bed as occupied
const createIPD = async (req, res, next) => {
  try {
    const { patientId, doctorId, wardId, admissionDate, diagnosis, treatmentPlan } = req.body

    if (!patientId || !doctorId || !admissionDate) {
      return res.status(400).json({ success: false, message: 'Patient, doctor, and admission date are required' })
    }

    const patient = await Patient.findByPk(patientId)
    if (!patient) return res.status(400).json({ success: false, message: 'Selected patient does not exist' })
    const doctor = await Doctor.findByPk(doctorId)
    if (!doctor) return res.status(400).json({ success: false, message: 'Selected doctor does not exist' })

    let bedNo = null
    if (wardId) {
      const ward = await Ward.findByPk(wardId)
      if (!ward) return res.status(400).json({ success: false, message: 'Selected bed does not exist' })
      if (ward.status === 'occupied') return res.status(400).json({ success: false, message: 'Selected bed is already occupied' })
      bedNo = ward.bedNo
      await ward.update({ status: 'occupied' })
    }

    const admission = await IPD.create({ patientId, doctorId, wardId, bedNo, admissionDate, diagnosis, treatmentPlan })
    const full = await IPD.findByPk(admission.id, { include: includeRelations })
    res.status(201).json({ success: true, data: full })
  } catch (err) { next(err) }
}

// PUT /api/ipd/:id — also used for discharge (send dischargeDate + dischargeNotes)
const updateIPD = async (req, res, next) => {
  try {
    const admission = await IPD.findByPk(req.params.id)
    if (!admission) return res.status(404).json({ success: false, message: 'IPD admission not found' })

    const wasDischarged = Boolean(admission.dischargeDate)
    const { dischargeDate, dischargeNotes, diagnosis, treatmentPlan } = req.body

    await admission.update({ dischargeDate, dischargeNotes, diagnosis, treatmentPlan })

    // Free up the bed the moment a discharge date is set (only once)
    if (dischargeDate && !wasDischarged && admission.wardId) {
      const ward = await Ward.findByPk(admission.wardId)
      if (ward) await ward.update({ status: 'available' })
    }

    const full = await IPD.findByPk(admission.id, { include: includeRelations })
    res.json({ success: true, data: full })
  } catch (err) { next(err) }
}

// DELETE /api/ipd/:id
const deleteIPD = async (req, res, next) => {
  try {
    const admission = await IPD.findByPk(req.params.id)
    if (!admission) return res.status(404).json({ success: false, message: 'IPD admission not found' })

    // Free the bed if this admission is still active
    if (!admission.dischargeDate && admission.wardId) {
      const ward = await Ward.findByPk(admission.wardId)
      if (ward) await ward.update({ status: 'available' })
    }

    await admission.destroy()
    res.json({ success: true, message: 'IPD admission deleted successfully' })
  } catch (err) { next(err) }
}

// GET /api/ipd/wards — auto-seeds a default ward/bed layout the first time it's called
const getWards = async (req, res, next) => {
  try {
    const count = await Ward.count()
    if (count === 0) {
      const defaults = []
      ;['B-01', 'B-02', 'B-03', 'B-04', 'B-05', 'B-06'].forEach((bedNo) =>
        defaults.push({ name: 'General Ward', roomNo: 'G-1', bedNo, status: 'available', chargePerDay: 1500 }))
      ;['I-01', 'I-02', 'I-03'].forEach((bedNo) =>
        defaults.push({ name: 'ICU', roomNo: 'ICU-1', bedNo, status: 'available', chargePerDay: 5000 }))
      ;['M-01', 'M-02', 'M-03', 'M-04'].forEach((bedNo) =>
        defaults.push({ name: 'Maternity Ward', roomNo: 'M-1', bedNo, status: 'available', chargePerDay: 2000 }))
      await Ward.bulkCreate(defaults)
    }

    const wards = await Ward.findAll({ order: [['name', 'ASC'], ['bedNo', 'ASC']] })
    res.json({ success: true, count: wards.length, data: wards })
  } catch (err) { next(err) }
}

module.exports = { getAllIPD, getIPD, createIPD, updateIPD, deleteIPD, getWards }
