module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id:           { type: DataTypes.INTEGER,     primaryKey: true, autoIncrement: true },
    name:         { type: DataTypes.STRING(100), allowNull: false },
    email:        { type: DataTypes.STRING(150), allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING(255), allowNull: false },
    role:         { type: DataTypes.ENUM('admin','doctor','receptionist','nurse','pharmacist','accountant','patient'), allowNull: false },
    departmentId: { type: DataTypes.INTEGER,     allowNull: true  },
    phone:        { type: DataTypes.STRING(20),  allowNull: true  },
    status:       { type: DataTypes.ENUM('active','inactive'), defaultValue: 'active' },
  }, { tableName: 'users', timestamps: true })
  return User
}
