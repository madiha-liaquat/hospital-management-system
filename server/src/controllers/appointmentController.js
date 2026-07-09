const { Appointment, Patient, Doctor } = require('../models')

const includeRelations = [
  { model: Patient, as: 'patient', attributes: ['id', 'name', 'phone'] },
  { model: Doctor,  as: 'doctor',  attributes: ['id', 'name', 'specialization'] },
]

// GET /api/appointments — list all, supports ?status= and ?date=
const getAllAppointments = async (req, res, next) => {
  try {
    const { status, date } = req.query
    const where = {}
    if (status) where.status = status
    if (date)   where.date = date

    const appointments = await Appointment.findAll({
      where,
      include: includeRelations,
      order: [['date', 'DESC'], ['time', 'DESC']],
    })
    res.json({ success: true, count: appointments.length, data: appointments })
  } catch (err) { next(err) }
}

// GET /api/appointments/:id
const getAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id, { include: includeRelations })
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' })
    res.json({ success: true, data: appointment })
  } catch (err) { next(err) }
}

// POST /api/appointments
const createAppointment = async (req, res, next) => {
  try {
    const { patientId, doctorId, date, time, status, reason } = req.body

    if (!patientId || !doctorId || !date || !time) {
      return res.status(400).json({ success: false, message: 'Patient, doctor, date, and time are required' })
    }

    const patient = await Patient.findByPk(patientId)
    if (!patient) return res.status(400).json({ success: false, message: 'Selected patient does not exist' })

    const doctor = await Doctor.findByPk(doctorId)
    if (!doctor) return res.status(400).json({ success: false, message: 'Selected doctor does not exist' })

    const appointment = await Appointment.create({
      patientId, doctorId, date, time, status: status || 'pending', reason,
    })

    const full = await Appointment.findByPk(appointment.id, { include: includeRelations })
    res.status(201).json({ success: true, data: full })
  } catch (err) { next(err) }
}

// PUT /api/appointments/:id
const updateAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id)
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' })

    const { patientId, doctorId, date, time, status, reason } = req.body
    await appointment.update({ patientId, doctorId, date, time, status, reason })

    const full = await Appointment.findByPk(appointment.id, { include: includeRelations })
    res.json({ success: true, data: full })
  } catch (err) { next(err) }
}

// DELETE /api/appointments/:id
const deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id)
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' })

    await appointment.destroy()
    res.json({ success: true, message: 'Appointment deleted successfully' })
  } catch (err) { next(err) }
}

module.exports = { getAllAppointments, getAppointment, createAppointment, updateAppointment, deleteAppointment }
