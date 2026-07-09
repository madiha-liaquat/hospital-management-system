module.exports = (sequelize, DataTypes) => {
  const LabTest = sequelize.define('LabTest', {
    id:         { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
    patientId:  { type: DataTypes.INTEGER,     allowNull: false },
    doctorId:   { type: DataTypes.INTEGER,     allowNull: true  },
    testName:   { type: DataTypes.STRING(150), allowNull: false },
    sampleType: { type: DataTypes.STRING(100), allowNull: true  },
    status:     { type: DataTypes.ENUM('Pending','Completed'), defaultValue: 'Pending' },
    result:     { type: DataTypes.TEXT,        allowNull: true  },
    date:       { type: DataTypes.DATEONLY,    allowNull: false },
  }, { tableName: 'lab_tests', timestamps: true })
  return LabTest
}
