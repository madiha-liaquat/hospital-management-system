const { Bill, BillItem, Patient } = require('../models')

const includeRelations = [
  { model: Patient,  as: 'patient', attributes: ['id', 'name', 'phone'] },
  { model: BillItem, as: 'items' },
]

const deriveStatus = (totalAmount, paidAmount) => {
  const total = Number(totalAmount) || 0
  const paid  = Number(paidAmount) || 0
  if (paid <= 0) return 'Pending'
  if (paid >= total) return 'Paid'
  return 'Partial'
}

const mapItems = (billId, items = []) =>
  items
    .filter((it) => it.description?.trim() && it.amount)
    .map((it) => ({ billId, description: it.description, category: it.category, amount: it.amount }))

// GET /api/billing — supports ?status=
const getAllBills = async (req, res, next) => {
  try {
    const { status } = req.query
    const where = status ? { status } : {}

    const bills = await Bill.findAll({ where, include: includeRelations, order: [['date', 'DESC']] })
    res.json({ success: true, count: bills.length, data: bills })
  } catch (err) { next(err) }
}

// GET /api/billing/:id
const getBill = async (req, res, next) => {
  try {
    const bill = await Bill.findByPk(req.params.id, { include: includeRelations })
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found' })
    res.json({ success: true, data: bill })
  } catch (err) { next(err) }
}

// POST /api/billing — generate an invoice from line items
const createBill = async (req, res, next) => {
  try {
    const { patientId, paidAmount, paymentMethod, insuranceInfo, date, items } = req.body

    if (!patientId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Patient and at least one billing item are required' })
    }

    const patient = await Patient.findByPk(patientId)
    if (!patient) return res.status(400).json({ success: false, message: 'Selected patient does not exist' })

    const totalAmount = items.reduce((sum, it) => sum + (Number(it.amount) || 0), 0)
    const status = deriveStatus(totalAmount, paidAmount)

    const bill = await Bill.create({
      patientId, totalAmount, paidAmount: paidAmount || 0, paymentMethod, insuranceInfo,
      status, date: date || new Date().toISOString().slice(0, 10),
    })

    const billItems = mapItems(bill.id, items)
    if (billItems.length > 0) await BillItem.bulkCreate(billItems)

    const full = await Bill.findByPk(bill.id, { include: includeRelations })
    res.status(201).json({ success: true, data: full })
  } catch (err) { next(err) }
}

// PUT /api/billing/:id — edit items and/or record a payment
const updateBill = async (req, res, next) => {
  try {
    const bill = await Bill.findByPk(req.params.id)
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found' })

    const { paidAmount, paymentMethod, insuranceInfo, date, items } = req.body

    let totalAmount = bill.totalAmount
    if (Array.isArray(items)) {
      totalAmount = items.reduce((sum, it) => sum + (Number(it.amount) || 0), 0)
      await BillItem.destroy({ where: { billId: bill.id } })
      const billItems = mapItems(bill.id, items)
      if (billItems.length > 0) await BillItem.bulkCreate(billItems)
    }

    const finalPaid = paidAmount ?? bill.paidAmount
    const status = deriveStatus(totalAmount, finalPaid)

    await bill.update({ totalAmount, paidAmount: finalPaid, paymentMethod, insuranceInfo, date, status })

    const full = await Bill.findByPk(bill.id, { include: includeRelations })
    res.json({ success: true, data: full })
  } catch (err) { next(err) }
}

// DELETE /api/billing/:id
const deleteBill = async (req, res, next) => {
  try {
    const bill = await Bill.findByPk(req.params.id)
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found' })

    await BillItem.destroy({ where: { billId: bill.id } })
    await bill.destroy()
    res.json({ success: true, message: 'Bill deleted successfully' })
  } catch (err) { next(err) }
}

module.exports = { getAllBills, getBill, createBill, updateBill, deleteBill }
