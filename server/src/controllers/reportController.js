const { Patient, Doctor, Department, Appointment, Bill, Medicine, OPD } = require('../models')
const { Op, fn, col, literal } = require('sequelize')

const dateWhere = (field, startDate, endDate) => {
  if (!startDate && !endDate) return {}
  const range = {}
  if (startDate) range[Op.gte] = startDate
  if (endDate)   range[Op.lte] = endDate
  return { [field]: range }
}

// GET /api/reports/patients?startDate=&endDate=
const getPatientReport = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query
    const where = dateWhere('registrationDate', startDate, endDate)

    const totalPatients = await Patient.count()
    const inRange = await Patient.count({ where })

    const monthly = await Patient.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('registrationDate'), '%Y-%m'), 'month'],
        [fn('COUNT', col('id')), 'count'],
      ],
      where,
      group: ['month'],
      order: [[literal('month'), 'ASC']],
      raw: true,
    })

    res.json({ success: true, data: { totalPatients, newInRange: inRange, monthly } })
  } catch (err) { next(err) }
}

// GET /api/reports/revenue?startDate=&endDate=
const getRevenueReport = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query
    const where = dateWhere('date', startDate, endDate)

    const bills = await Bill.findAll({ where, attributes: ['totalAmount', 'paidAmount', 'status'] })
    const totalBilled = bills.reduce((sum, b) => sum + Number(b.totalAmount), 0)
    const totalCollected = bills.reduce((sum, b) => sum + Number(b.paidAmount), 0)
    const outstanding = totalBilled - totalCollected

    const monthly = await Bill.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('date'), '%Y-%m'), 'month'],
        [fn('SUM', col('paidAmount')), 'revenue'],
      ],
      where,
      group: ['month'],
      order: [[literal('month'), 'ASC']],
      raw: true,
    })

    res.json({ success: true, data: { totalBilled, totalCollected, outstanding, invoiceCount: bills.length, monthly } })
  } catch (err) { next(err) }
}

// GET /api/reports/doctors?department=
const getDoctorReport = async (req, res, next) => {
  try {
    const { department } = req.query
    const doctorWhere = {}
    if (department && department !== 'All') {
      const dept = await Department.findOne({ where: { name: department } })
      doctorWhere.departmentId = dept ? dept.id : -1
    }

    const doctors = await Doctor.findAll({
      where: doctorWhere,
      include: [{ model: Department, as: 'department', attributes: ['id', 'name'] }],
    })

    const visitCounts = await OPD.findAll({
      attributes: ['doctorId', [fn('COUNT', col('id')), 'visitCount']],
      group: ['doctorId'],
      raw: true,
    })
    const visitMap = Object.fromEntries(visitCounts.map((v) => [v.doctorId, Number(v.visitCount)]))

    const byDepartment = {}
    doctors.forEach((d) => {
      const deptName = d.department?.name || 'Unassigned'
      byDepartment[deptName] = (byDepartment[deptName] || 0) + (visitMap[d.id] || 0)
    })

    res.json({
      success: true,
      data: {
        doctors: doctors.map((d) => ({ id: d.id, name: d.name, specialization: d.specialization, department: d.department?.name || null, visits: visitMap[d.id] || 0 })),
        byDepartment,
      },
    })
  } catch (err) { next(err) }
}

// GET /api/reports/appointments?startDate=&endDate=
const getAppointmentReport = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query
    const where = dateWhere('date', startDate, endDate)

    const statusCounts = await Appointment.findAll({
      attributes: ['status', [fn('COUNT', col('id')), 'count']],
      where,
      group: ['status'],
      raw: true,
    })

    const total = statusCounts.reduce((sum, s) => sum + Number(s.count), 0)

    res.json({ success: true, data: { total, byStatus: statusCounts } })
  } catch (err) { next(err) }
}

// GET /api/reports/pharmacy
const getPharmacyReport = async (req, res, next) => {
  try {
    const medicines = await Medicine.findAll({
      attributes: ['id', 'name', 'category', 'stockQty', 'unitPrice'],
      order: [['stockQty', 'ASC']],
    })

    const lowStock = medicines.filter((m) => m.stockQty < 20)
    const totalStockValue = medicines.reduce((sum, m) => sum + Number(m.stockQty) * Number(m.unitPrice), 0)

    res.json({ success: true, data: { medicines, lowStock, totalStockValue } })
  } catch (err) { next(err) }
}

module.exports = { getPatientReport, getRevenueReport, getDoctorReport, getAppointmentReport, getPharmacyReport }
