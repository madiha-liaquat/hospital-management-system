const { LabTest, Patient, Doctor } = require('../models')

const includeRelations = [
  { model: Patient, as: 'patient', attributes: ['id', 'name'] },
  { model: Doctor,  as: 'doctor',  attributes: ['id', 'name'] },
]

// GET /api/lab-tests — supports ?status=
const getAllLabTests = async (req, res, next) => {
  try {
    const { status } = req.query
    const where = status ? { status } : {}

    const tests = await LabTest.findAll({ where, include: includeRelations, order: [['date', 'DESC']] })
    res.json({ success: true, count: tests.length, data: tests })
  } catch (err) { next(err) }
}

// GET /api/lab-tests/:id
const getLabTest = async (req, res, next) => {
  try {
    const test = await LabTest.findByPk(req.params.id, { include: includeRelations })
    if (!test) return res.status(404).json({ success: false, message: 'Lab test not found' })
    res.json({ success: true, data: test })
  } catch (err) { next(err) }
}

// POST /api/lab-tests — order a new test
const createLabTest = async (req, res, next) => {
  try {
    const { patientId, doctorId, testName, sampleType, date } = req.body

    if (!patientId || !testName || !date) {
      return res.status(400).json({ success: false, message: 'Patient, test name, and date are required' })
    }

    const patient = await Patient.findByPk(patientId)
    if (!patient) return res.status(400).json({ success: false, message: 'Selected patient does not exist' })

    const test = await LabTest.create({ patientId, doctorId, testName, sampleType, date, status: 'Pending' })
    const full = await LabTest.findByPk(test.id, { include: includeRelations })
    res.status(201).json({ success: true, data: full })
  } catch (err) { next(err) }
}

// PUT /api/lab-tests/:id — used both to edit the order and to enter results
const updateLabTest = async (req, res, next) => {
  try {
    const test = await LabTest.findByPk(req.params.id)
    if (!test) return res.status(404).json({ success: false, message: 'Lab test not found' })

    const { patientId, doctorId, testName, sampleType, date, status, result } = req.body
    await test.update({ patientId, doctorId, testName, sampleType, date, status, result })

    const full = await LabTest.findByPk(test.id, { include: includeRelations })
    res.json({ success: true, data: full })
  } catch (err) { next(err) }
}

// DELETE /api/lab-tests/:id
const deleteLabTest = async (req, res, next) => {
  try {
    const test = await LabTest.findByPk(req.params.id)
    if (!test) return res.status(404).json({ success: false, message: 'Lab test not found' })

    await test.destroy()
    res.json({ success: true, message: 'Lab test deleted successfully' })
  } catch (err) { next(err) }
}

module.exports = { getAllLabTests, getLabTest, createLabTest, updateLabTest, deleteLabTest }
