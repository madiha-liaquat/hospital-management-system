module.exports = (sequelize, DataTypes) => {
  const Doctor = sequelize.define('Doctor', {
    id:                { type: DataTypes.INTEGER,      primaryKey: true, autoIncrement: true },
    name:              { type: DataTypes.STRING(100),  allowNull: false },
    specialization:    { type: DataTypes.STRING(100),  allowNull: true  },
    phone:             { type: DataTypes.STRING(20),   allowNull: true  },
    email:             { type: DataTypes.STRING(150),  allowNull: true  },
    departmentId:      { type: DataTypes.INTEGER,      allowNull: true  },
    qualification:     { type: DataTypes.STRING(150),  allowNull: true  },
    experience:        { type: DataTypes.INTEGER,      allowNull: true  },
    consultationFee:   { type: DataTypes.DECIMAL(10,2),allowNull: true  },
    availability:      { type: DataTypes.JSON,         allowNull: true  },
  }, { tableName: 'doctors', timestamps: true })
  return Doctor
}
