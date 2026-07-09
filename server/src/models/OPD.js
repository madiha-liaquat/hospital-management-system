module.exports = (sequelize, DataTypes) => {
  const OPD = sequelize.define('OPD', {
    id:           { type: DataTypes.INTEGER,  primaryKey: true, autoIncrement: true },
    patientId:    { type: DataTypes.INTEGER,  allowNull: false },
    doctorId:     { type: DataTypes.INTEGER,  allowNull: false },
    date:         { type: DataTypes.DATEONLY, allowNull: false },
    vitals:       { type: DataTypes.JSON,     allowNull: true  },
    diagnosis:    { type: DataTypes.TEXT,     allowNull: true  },
    notes:        { type: DataTypes.TEXT,     allowNull: true  },
    followUpDate: { type: DataTypes.DATEONLY, allowNull: true  },
  }, { 
    tableName: 'opd_visits', 
    timestamps: true 
  });

  OPD.associate = (models) => {
    // Defines standard relations so `include` calls work automatically
    OPD.belongsTo(models.Patient, { foreignKey: 'patientId' });
    OPD.belongsTo(models.Doctor, { foreignKey: 'doctorId' });
    OPD.hasMany(models.OPDPrescriptionItem, { foreignKey: 'opdId', as: 'prescriptions' });
  };

  return OPD;
};