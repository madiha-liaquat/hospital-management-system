const { Medicine, PharmacySale, PharmacySaleItem, Patient } = require('../models')
const { Op } = require('sequelize')

// ===== Medicines =====

// GET /api/pharmacy/medicines — supports ?search=
const getAllMedicines = async (req, res, next) => {
  try {
    const { search } = req.query
    const where = search
      ? { [Op.or]: [{ name: { [Op.like]: `%${search}%` } }, { category: { [Op.like]: `%${search}%` } }] }
      : {}

    const medicines = await Medicine.findAll({ where, order: [['name', 'ASC']] })
    res.json({ success: true, count: medicines.length, data: medicines })
  } catch (err) { next(err) }
}

// GET /api/pharmacy/medicines/:id
const getMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id)
    if (!medicine) return res.status(404).json({ success: false, message: 'Medicine not found' })
    res.json({ success: true, data: medicine })
  } catch (err) { next(err) }
}

// POST /api/pharmacy/medicines
const createMedicine = async (req, res, next) => {
  try {
    const { name, category, stockQty, unitPrice, expiryDate, supplier } = req.body
    if (!name || unitPrice == null) {
      return res.status(400).json({ success: false, message: 'Name and unit price are required' })
    }
    const medicine = await Medicine.create({ name, category, stockQty: stockQty || 0, unitPrice, expiryDate, supplier })
    res.status(201).json({ success: true, data: medicine })
  } catch (err) { next(err) }
}

// PUT /api/pharmacy/medicines/:id
const updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id)
    if (!medicine) return res.status(404).json({ success: false, message: 'Medicine not found' })

    const { name, category, stockQty, unitPrice, expiryDate, supplier } = req.body
    await medicine.update({ name, category, stockQty, unitPrice, expiryDate, supplier })
    res.json({ success: true, data: medicine })
  } catch (err) { next(err) }
}

// DELETE /api/pharmacy/medicines/:id
const deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id)
    if (!medicine) return res.status(404).json({ success: false, message: 'Medicine not found' })
    await medicine.destroy()
    res.json({ success: true, message: 'Medicine deleted successfully' })
  } catch (err) { next(err) }
}

// ===== Sales =====

const saleIncludes = [
  { model: Patient, as: 'patient', attributes: ['id', 'name'] },
  { model: PharmacySaleItem, as: 'items', include: [{ model: Medicine, as: 'medicine', attributes: ['id', 'name'] }] },
]

// GET /api/pharmacy/sales
const getAllSales = async (req, res, next) => {
  try {
    const sales = await PharmacySale.findAll({ include: saleIncludes, order: [['createdAt', 'DESC']] })
    res.json({ success: true, count: sales.length, data: sales })
  } catch (err) { next(err) }
}

// POST /api/pharmacy/sales — sells a list of medicines, reduces stock, records the sale
const createSale = async (req, res, next) => {
  try {
    const { patientId, date, items } = req.body

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'At least one medicine item is required' })
    }

    // Validate stock and compute total before writing anything
    let totalAmount = 0
    const resolvedItems = []
    for (const item of items) {
      const medicine = await Medicine.findByPk(item.medicineId)
      if (!medicine) return res.status(400).json({ success: false, message: `Medicine ID ${item.medicineId} not found` })
      const qty = Number(item.quantity) || 0
      if (qty <= 0) return res.status(400).json({ success: false, message: `Invalid quantity for ${medicine.name}` })
      if (medicine.stockQty < qty) return res.status(400).json({ success: false, message: `Not enough stock for ${medicine.name} (available: ${medicine.stockQty})` })

      const price = Number(medicine.unitPrice)
      totalAmount += price * qty
      resolvedItems.push({ medicine, quantity: qty, price })
    }

    const sale = await PharmacySale.create({ patientId: patientId || null, totalAmount, date: date || new Date().toISOString().slice(0, 10) })

    for (const { medicine, quantity, price } of resolvedItems) {
      await PharmacySaleItem.create({ saleId: sale.id, medicineId: medicine.id, quantity, price })
      await medicine.update({ stockQty: medicine.stockQty - quantity })
    }

    const full = await PharmacySale.findByPk(sale.id, { include: saleIncludes })
    res.status(201).json({ success: true, data: full })
  } catch (err) { next(err) }
}

module.exports = { getAllMedicines, getMedicine, createMedicine, updateMedicine, deleteMedicine, getAllSales, createSale }
