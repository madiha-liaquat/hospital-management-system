module.exports = (sequelize, DataTypes) => {
  const Bill = sequelize.define('Bill', {
    id:            { type: DataTypes.INTEGER,       primaryKey: true, autoIncrement: true },
    patientId:     { type: DataTypes.INTEGER,       allowNull: false },
    totalAmount:   { type: DataTypes.DECIMAL(10,2), allowNull: false },
    paidAmount:    { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0 },
    paymentMethod: { type: DataTypes.ENUM('Cash','Card','UPI','Insurance','Other'), allowNull: true },
    insuranceInfo: { type: DataTypes.STRING(200),   allowNull: true  },
    status:        { type: DataTypes.ENUM('Paid','Pending','Partial'), defaultValue: 'Pending' },
    date:          { type: DataTypes.DATEONLY,      allowNull: false },
  }, { tableName: 'bills', timestamps: true })
  return Bill
}
