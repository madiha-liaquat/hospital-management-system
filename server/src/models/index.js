const { sequelize, testConnection } = require('../config/db')
const { DataTypes } = require('sequelize')

const User                = require('./User')(sequelize, DataTypes)
const Department          = require('./Department')(sequelize, DataTypes)
const Patient             = require('./Patient')(sequelize, DataTypes)
const Doctor              = require('./Doctor')(sequelize, DataTypes)
const Appointment         = require('./Appointment')(sequelize, DataTypes)
const OPD                 = require('./OPD')(sequelize, DataTypes)
const OPDPrescriptionItem = require('./OPDPrescriptionItem')(sequelize, DataTypes)
const IPD                 = require('./IPD')(sequelize, DataTypes)
const Ward                = require('./Ward')(sequelize, DataTypes)
const Medicine            = require('./Medicine')(sequelize, DataTypes)
const PharmacySale        = require('./PharmacySale')(sequelize, DataTypes)
const PharmacySaleItem    = require('./PharmacySaleItem')(sequelize, DataTypes)
const LabTest             = require('./LabTest')(sequelize, DataTypes)
const Bill                = require('./Bill')(sequelize, DataTypes)
const BillItem            = require('./BillItem')(sequelize, DataTypes)

// Associations
User.belongsTo(Department,        { foreignKey: 'departmentId', as: 'department' })
Department.hasMany(User,          { foreignKey: 'departmentId', as: 'users'      })
Doctor.belongsTo(Department,      { foreignKey: 'departmentId', as: 'department' })
Department.hasMany(Doctor,        { foreignKey: 'departmentId', as: 'doctors'    })

Appointment.belongsTo(Patient,    { foreignKey: 'patientId', as: 'patient' })
Appointment.belongsTo(Doctor,     { foreignKey: 'doctorId',  as: 'doctor'  })
Patient.hasMany(Appointment,      { foreignKey: 'patientId', as: 'appointments' })
Doctor.hasMany(Appointment,       { foreignKey: 'doctorId',  as: 'appointments' })

OPD.belongsTo(Patient,            { foreignKey: 'patientId', as: 'patient' })
OPD.belongsTo(Doctor,             { foreignKey: 'doctorId',  as: 'doctor'  })
OPD.hasMany(OPDPrescriptionItem,  { foreignKey: 'opdId',     as: 'prescriptions' })
OPDPrescriptionItem.belongsTo(OPD,{ foreignKey: 'opdId',     as: 'opd'     })

IPD.belongsTo(Patient,            { foreignKey: 'patientId', as: 'patient' })
IPD.belongsTo(Doctor,             { foreignKey: 'doctorId',  as: 'doctor'  })
IPD.belongsTo(Ward,               { foreignKey: 'wardId',    as: 'ward'    })
Patient.hasMany(IPD,              { foreignKey: 'patientId', as: 'ipdRecords' })

PharmacySale.belongsTo(Patient,         { foreignKey: 'patientId', as: 'patient'  })
PharmacySale.hasMany(PharmacySaleItem,  { foreignKey: 'saleId',    as: 'items'    })
PharmacySaleItem.belongsTo(PharmacySale,{ foreignKey: 'saleId',    as: 'sale'     })
PharmacySaleItem.belongsTo(Medicine,    { foreignKey: 'medicineId',as: 'medicine' })

LabTest.belongsTo(Patient, { foreignKey: 'patientId', as: 'patient' })
LabTest.belongsTo(Doctor,  { foreignKey: 'doctorId',  as: 'doctor'  })

Bill.belongsTo(Patient,   { foreignKey: 'patientId', as: 'patient' })
Bill.hasMany(BillItem,    { foreignKey: 'billId',    as: 'items'   })
BillItem.belongsTo(Bill,  { foreignKey: 'billId',    as: 'bill'    })

module.exports = {
  sequelize, testConnection,
  User, Department, Patient, Doctor, Appointment,
  OPD, OPDPrescriptionItem, IPD, Ward,
  Medicine, PharmacySale, PharmacySaleItem,
  LabTest, Bill, BillItem,
}
