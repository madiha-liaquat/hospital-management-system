module.exports = (sequelize, DataTypes) => {
  const Ward = sequelize.define('Ward', {
    id:           { type: DataTypes.INTEGER,      primaryKey: true, autoIncrement: true },
    name:         { type: DataTypes.STRING(100),  allowNull: false },
    roomNo:       { type: DataTypes.STRING(20),   allowNull: true  },
    bedNo:        { type: DataTypes.STRING(20),   allowNull: true  },
    status:       { type: DataTypes.ENUM('available','occupied'), defaultValue: 'available' },
    chargePerDay: { type: DataTypes.DECIMAL(10,2),allowNull: true  },
  }, { tableName: 'wards', timestamps: true })
  return Ward
}
