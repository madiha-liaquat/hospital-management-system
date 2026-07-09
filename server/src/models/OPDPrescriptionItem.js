module.exports = (sequelize, DataTypes) => {
  const OPDPrescriptionItem = sequelize.define('OPDPrescriptionItem', {
    id:           { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
    opdId:        { type: DataTypes.INTEGER,     allowNull: false },
    medicineName: { type: DataTypes.STRING(150), allowNull: false },
    dosage:       { type: DataTypes.STRING(50),  allowNull: true  },
    frequency:    { type: DataTypes.STRING(100), allowNull: true  },
    duration:     { type: DataTypes.STRING(100), allowNull: true  },
  }, { 
    tableName: 'opd_prescription_items', 
    timestamps: true 
  });

  OPDPrescriptionItem.associate = (models) => {
    OPDPrescriptionItem.belongsTo(models.OPD, { foreignKey: 'opdId' });
  };

  return OPDPrescriptionItem;
};