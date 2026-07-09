module.exports = (sequelize, DataTypes) => {
  const Patient = sequelize.define('Patient', {
    id:               { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
    name:             { type: DataTypes.STRING(100), allowNull: false },
    age:              { type: DataTypes.INTEGER,     allowNull: true  },
    gender:           { type: DataTypes.ENUM('male','female','other'), allowNull: true },
    phone:            { type: DataTypes.STRING(20),  allowNull: true  },
    address:          { type: DataTypes.TEXT,        allowNull: true  },
    bloodGroup:       { type: DataTypes.STRING(5),   allowNull: true  },
    emergencyContact: { type: DataTypes.STRING(20),  allowNull: true  },
    medicalHistory:   { type: DataTypes.TEXT,        allowNull: true  },
    registrationDate: { type: DataTypes.DATEONLY,    defaultValue: DataTypes.NOW },
  }, { tableName: 'patients', timestamps: true })
  return Patient
}
 