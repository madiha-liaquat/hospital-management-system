module.exports = (sequelize, DataTypes) => {
  const IPD = sequelize.define('IPD', {
    id:            { type: DataTypes.INTEGER,   primaryKey: true, autoIncrement: true },
    patientId:     { type: DataTypes.INTEGER,   allowNull: false },
    doctorId:      { type: DataTypes.INTEGER,   allowNull: false },
    wardId:        { type: DataTypes.INTEGER,   allowNull: true  },
    bedNo:         { type: DataTypes.STRING(20),allowNull: true  },
    admissionDate: { type: DataTypes.DATEONLY,  allowNull: false },
    dischargeDate: { type: DataTypes.DATEONLY,  allowNull: true  },
    diagnosis:     { type: DataTypes.TEXT,      allowNull: true  },
    treatmentPlan: { type: DataTypes.TEXT,      allowNull: true  },
    dischargeNotes:{ type: DataTypes.TEXT,      allowNull: true  },
  }, { tableName: 'ipd_admissions', timestamps: true })
  return IPD
}