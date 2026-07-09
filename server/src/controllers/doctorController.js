const { Doctor, Department } = require('../models')
const { Op } = require('sequelize')

// GET /api/doctors — list all, supports ?search=
const getAllDoctors = async (req, res, next) => {
  try {
    const { search } = req.query
    const where = search
      ? {
          [Op.or]: [
            { name:           { [Op.like]: `%${search}%` } },
            { specialization: { [Op.like]: `%${search}%` } },
            { phone:          { [Op.like]: `%${search}%` } },
          ],
        }
      : {}

    const doctors = await Doctor.findAll({
      where,
      include: [{ model: Department, as: 'department', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']],
    })
    res.json({ success: true, count: doctors.length, data: doctors })
  } catch (err) { next(err) }
}

// GET /api/doctors/:id
const getDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id, {
      include: [{ model: Department, as: 'department', attributes: ['id', 'name'] }],
    })
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' })
    res.json({ success: true, data: doctor })
  } catch (err) { next(err) }
}

// POST /api/doctors
const createDoctor = async (req, res, next) => {
  try {
    const {
      name, specialization, phone, email, departmentId,
      qualification, experience, consultationFee, availability,
    } = req.body

    if (!name) {
      return res.status(400).json({ success: false, message: 'Name is required' })
    }

    const doctor = await Doctor.create({
      name, specialization, phone, email, departmentId,
      qualification, experience, consultationFee, availability,
    })
    res.status(201).json({ success: true, data: doctor })
  } catch (err) { next(err) }
}

// PUT /api/doctors/:id
const updateDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id)
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' })

    const {
      name, specialization, phone, email, departmentId,
      qualification, experience, consultationFee, availability,
    } = req.body
    await doctor.update({
      name, specialization, phone, email, departmentId,
      qualification, experience, consultationFee, availability,
    })

    res.json({ success: true, data: doctor })
  } catch (err) { next(err) }
}

// DELETE /api/doctors/:id
const deleteDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id)
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' })

    await doctor.destroy()
    res.json({ success: true, message: 'Doctor deleted successfully' })
  } catch (err) { next(err) }
}

module.exports = { getAllDoctors, getDoctor, createDoctor, updateDoctor, deleteDoctor }
