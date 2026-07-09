module.exports = (sequelize, DataTypes) => {
  const PharmacySale = sequelize.define('PharmacySale', {
    id:          { type: DataTypes.INTEGER,       primaryKey: true, autoIncrement: true },
    patientId:   { type: DataTypes.INTEGER,       allowNull: true  },
    totalAmount: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    date:        { type: DataTypes.DATEONLY,      allowNull: false },
  }, { tableName: 'pharmacy_sales', timestamps: true })
  return PharmacySale
}
