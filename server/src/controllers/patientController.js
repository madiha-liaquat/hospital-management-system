const { Patient } = require('../models')
const { Op } = require('sequelize')

// GET /api/patients — list all, supports ?search=
const getAllPatients = async (req, res, next) => {
  try {
    const { search } = req.query
    const where = search
      ? {
          [Op.or]: [
            { name:  { [Op.like]: `%${search}%` } },
            { phone: { [Op.like]: `%${search}%` } },
          ],
        }
      : {}

    const patients = await Patient.findAll({ where, order: [['createdAt', 'DESC']] })
    res.json({ success: true, count: patients.length, data: patients })
  } catch (err) { next(err) }
}

// GET /api/patients/:id
const getPatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByPk(req.params.id)
    if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' })
    res.json({ success: true, data: patient })
  } catch (err) { next(err) }
}

// POST /api/patients
const createPatient = async (req, res, next) => {
  try {
    const { name, age, gender, phone, address, bloodGroup, emergencyContact, medicalHistory } = req.body

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone are required' })
    }

    const patient = await Patient.create({
      name, age, gender, phone, address, bloodGroup, emergencyContact, medicalHistory,
    })
    res.status(201).json({ success: true, data: patient })
  } catch (err) { next(err) }
}

// PUT /api/patients/:id
const updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByPk(req.params.id)
    if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' })

    const { name, age, gender, phone, address, bloodGroup, emergencyContact, medicalHistory } = req.body
    await patient.update({ name, age, gender, phone, address, bloodGroup, emergencyContact, medicalHistory })

    res.json({ success: true, data: patient })
  } catch (err) { next(err) }
}

// DELETE /api/patients/:id
const deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByPk(req.params.id)
    if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' })

    await patient.destroy()
    res.json({ success: true, message: 'Patient deleted successfully' })
  } catch (err) { next(err) }
}

module.exports = { getAllPatients, getPatient, createPatient, updatePatient, deletePatient }
