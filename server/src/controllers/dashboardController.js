const { Patient, Doctor, Appointment, OPD, Bill } = require('../models')
const { Op, fn, col, literal } = require('sequelize')

const todayISO = () => new Date().toISOString().slice(0, 10)
const yesterdayISO = () => new Date(Date.now() - 86400000).toISOString().slice(0, 10)

const monthRange = (offset = 0) => {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const end   = new Date(now.getFullYear(), now.getMonth() + offset + 1, 0)
  return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) }
}

const pctChange = (current, previous) => {
  if (!previous) return current > 0 ? 100 : 0
  return Math.round(((current - previous) / previous) * 100)
}

// GET /api/dashboard/stats
const getStats = async (req, res, next) => {
  try {
    const today = todayISO()
    const yesterday = yesterdayISO()
    const thisMonth = monthRange(0)
    const lastMonth = monthRange(-1)

    const totalPatients = await Patient.count()
    const patientsThisMonth = await Patient.count({ where: { registrationDate: { [Op.between]: [thisMonth.start, thisMonth.end] } } })
    const patientsLastMonth = await Patient.count({ where: { registrationDate: { [Op.between]: [lastMonth.start, lastMonth.end] } } })

    const todaysAppointments = await Appointment.count({ where: { date: today } })
    const yesterdaysAppointments = await Appointment.count({ where: { date: yesterday } })

    const opdToday = await OPD.count({ where: { date: today } })
    const opdYesterday = await OPD.count({ where: { date: yesterday } })

    const billsThisMonth = await Bill.findAll({ where: { date: { [Op.between]: [thisMonth.start, thisMonth.end] } }, attributes: ['paidAmount'] })
    const billsLastMonth = await Bill.findAll({ where: { date: { [Op.between]: [lastMonth.start, lastMonth.end] } }, attributes: ['paidAmount'] })
    const revenueThisMonth = billsThisMonth.reduce((sum, b) => sum + Number(b.paidAmount), 0)
    const revenueLastMonth = billsLastMonth.reduce((sum, b) => sum + Number(b.paidAmount), 0)
    const totalRevenue = await Bill.sum('paidAmount') || 0

    res.json({
      success: true,
      data: {
        totalPatients,      patientsTrend:    pctChange(patientsThisMonth, patientsLastMonth),
        todaysAppointments, appointmentsTrend: pctChange(todaysAppointments, yesterdaysAppointments),
        opdToday,            opdTrend:          pctChange(opdToday, opdYesterday),
        totalRevenue,        revenueTrend:      pctChange(revenueThisMonth, revenueLastMonth),
      },
    })
  } catch (err) { next(err) }
}

// GET /api/dashboard/charts
const getCharts = async (req, res, next) => {
  try {
    const recentAppointments = await Appointment.findAll({
      include: [
        { model: Patient, as: 'patient', attributes: ['id', 'name'] },
        { model: Doctor,  as: 'doctor',  attributes: ['id', 'name'] },
      ],
      order: [['date', 'DESC'], ['time', 'DESC']],
      limit: 5,
    })

    const sevenDaysAgo = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10)
    const opdSummary = await OPD.findAll({
      attributes: ['date', [fn('COUNT', col('id')), 'count']],
      where: { date: { [Op.gte]: sevenDaysAgo } },
      group: ['date'],
      order: [['date', 'ASC']],
      raw: true,
    })

    const genderCounts = await Patient.findAll({
      attributes: ['gender', [fn('COUNT', col('id')), 'count']],
      group: ['gender'],
      raw: true,
    })

    const sixMonthsAgo = monthRange(-5).start
    const revenueOverview = await Bill.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('date'), '%Y-%m'), 'month'],
        [fn('SUM', col('paidAmount')), 'revenue'],
      ],
      where: { date: { [Op.gte]: sixMonthsAgo } },
      group: ['month'],
      order: [[literal('month'), 'ASC']],
      raw: true,
    })

    res.json({
      success: true,
      data: {
        recentAppointments: recentAppointments.map((a) => ({
          id: a.id, patient: a.patient?.name || '—', doctor: a.doctor?.name || '—', time: a.time, status: a.status,
        })),
        opdSummary,
        genderCounts,
        revenueOverview,
      },
    })
  } catch (err) { next(err) }
}

module.exports = { getStats, getCharts }
