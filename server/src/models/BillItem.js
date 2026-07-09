module.exports = (sequelize, DataTypes) => {
  const BillItem = sequelize.define('BillItem', {
    id:          { type: DataTypes.INTEGER,       primaryKey: true, autoIncrement: true },
    billId:      { type: DataTypes.INTEGER,       allowNull: false },
    description: { type: DataTypes.STRING(255),   allowNull: false },
    category:    { type: DataTypes.ENUM('Consultation','Lab Test','Medicine','Room Charges','Other'), allowNull: false },
    amount:      { type: DataTypes.DECIMAL(10,2), allowNull: false },
  }, { tableName: 'bill_items', timestamps: true })
  return BillItem
}
