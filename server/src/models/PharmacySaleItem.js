module.exports = (sequelize, DataTypes) => {
  const PharmacySaleItem = sequelize.define('PharmacySaleItem', {
    id:         { type: DataTypes.INTEGER,       primaryKey: true, autoIncrement: true },
    saleId:     { type: DataTypes.INTEGER,       allowNull: false },
    medicineId: { type: DataTypes.INTEGER,       allowNull: false },
    quantity:   { type: DataTypes.INTEGER,       allowNull: false },
    price:      { type: DataTypes.DECIMAL(10,2), allowNull: false },
  }, { tableName: 'pharmacy_sale_items', timestamps: true })
  return PharmacySaleItem
}
