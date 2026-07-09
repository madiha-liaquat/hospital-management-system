module.exports = (sequelize, DataTypes) => {
  const Medicine = sequelize.define('Medicine', {
    id:         { type: DataTypes.INTEGER,       primaryKey: true, autoIncrement: true },
    name:       { type: DataTypes.STRING(150),   allowNull: false },
    category:   { type: DataTypes.STRING(100),   allowNull: true  },
    stockQty:   { type: DataTypes.INTEGER,       allowNull: false, defaultValue: 0 },
    unitPrice:  { type: DataTypes.DECIMAL(10,2), allowNull: false },
    expiryDate: { type: DataTypes.DATEONLY,      allowNull: true  },
    supplier:   { type: DataTypes.STRING(150),   allowNull: true  },
  }, { tableName: 'medicines', timestamps: true })
  return Medicine
}
