const { OPD, OPDPrescriptionItem, Patient, Doctor } = require('../models')

const includeRelations = [
  { model: Patient, as: 'patient', attributes: ['id', 'name', 'age', 'gender'] },
  { model: Doctor,  as: 'doctor',  attributes: ['id', 'name', 'specialization'] },
  { model: OPDPrescriptionItem, as: 'prescriptions' },
]

const mapPrescriptionItems = (opdId, prescriptions = []) =>
  prescriptions
    .filter((p) => p.medicineName?.trim())
    .map((p) => ({
      opdId,
      medicineName: p.medicineName,
      dosage: p.dosage,
      frequency: p.frequency,
      duration: p.duration,
    }))

// GET /api/opd
const getAllOPD = async (req, res, next) => {
  try {
    const visits = await OPD.findAll({ include: includeRelations, order: [['date', 'DESC']] })
    res.json({ success: true, count: visits.length, data: visits })
  } catch (err) { next(err) }
}

// GET /api/opd/:id
const getOPD = async (req, res, next) => {
  try {
    const visit = await OPD.findByPk(req.params.id, { include: includeRelations })
    if (!visit) return res.status(404).json({ success: false, message: 'OPD visit not found' })
    res.json({ success: true, data: visit })
  } catch (err) { next(err) }
}

// POST /api/opd
const createOPD = async (req, res, next) => {
  try {
    const { patientId, doctorId, date, vitals, diagnosis, notes, followUpDate, prescriptions } = req.body

    if (!patientId || !doctorId || !date) {
      return res.status(400).json({ success: false, message: 'Patient, doctor, and date are required' })
    }

    const patient = await Patient.findByPk(patientId)
    if (!patient) return res.status(400).json({ success: false, message: 'Selected patient does not exist' })
    const doctor = await Doctor.findByPk(doctorId)
    if (!doctor) return res.status(400).json({ success: false, message: 'Selected doctor does not exist' })

    const visit = await OPD.create({ patientId, doctorId, date, vitals, diagnosis, notes, followUpDate })

    const items = mapPrescriptionItems(visit.id, prescriptions)
    if (items.length > 0) await OPDPrescriptionItem.bulkCreate(items)

    const full = await OPD.findByPk(visit.id, { include: includeRelations })
    res.status(201).json({ success: true, data: full })
  } catch (err) { next(err) }
}

// PUT /api/opd/:id
const updateOPD = async (req, res, next) => {
  try {
    const visit = await OPD.findByPk(req.params.id)
    if (!visit) return res.status(404).json({ success: false, message: 'OPD visit not found' })

    const { patientId, doctorId, date, vitals, diagnosis, notes, followUpDate, prescriptions } = req.body
    await visit.update({ patientId, doctorId, date, vitals, diagnosis, notes, followUpDate })

    if (Array.isArray(prescriptions)) {
      await OPDPrescriptionItem.destroy({ where: { opdId: visit.id } })
      const items = mapPrescriptionItems(visit.id, prescriptions)
      if (items.length > 0) await OPDPrescriptionItem.bulkCreate(items)
    }

    const full = await OPD.findByPk(visit.id, { include: includeRelations })
    res.json({ success: true, data: full })
  } catch (err) { next(err) }
}

// DELETE /api/opd/:id
const deleteOPD = async (req, res, next) => {
  try {
    const visit = await OPD.findByPk(req.params.id)
    if (!visit) return res.status(404).json({ success: false, message: 'OPD visit not found' })

    await OPDPrescriptionItem.destroy({ where: { opdId: visit.id } })
    await visit.destroy()
    res.json({ success: true, message: 'OPD visit deleted successfully' })
  } catch (err) { next(err) }
}

module.exports = { getAllOPD, getOPD, createOPD, updateOPD, deleteOPD }
