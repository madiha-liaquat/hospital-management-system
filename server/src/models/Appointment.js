module.exports = (sequelize, DataTypes) => {
  const Appointment = sequelize.define('Appointment', {
    id:        { type: DataTypes.INTEGER,  primaryKey: true, autoIncrement: true },
    patientId: { type: DataTypes.INTEGER,  allowNull: false },
    doctorId:  { type: DataTypes.INTEGER,  allowNull: false },
    date:      { type: DataTypes.DATEONLY, allowNull: false },
    time:      { type: DataTypes.TIME,     allowNull: false },
    status:    { type: DataTypes.ENUM('pending','confirmed','cancelled','completed'), defaultValue: 'pending' },
    reason:    { type: DataTypes.TEXT,     allowNull: true  },
  }, { tableName: 'appointments', timestamps: true })
  return Appointment
}
