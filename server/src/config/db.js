const { Sequelize } = require('sequelize')
const env = require('./env')

const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host:    env.db.host,
  port:    env.db.port,
  dialect: 'mysql',
  logging: env.nodeEnv === 'development' ? console.log : false,
  pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
})

const testConnection = async () => {
  try {
    await sequelize.authenticate()
    console.log('Database connection established successfully.')
  } catch (error) {
    console.error('Unable to connect to the database:', error.message)
  }
}

module.exports = { sequelize, testConnection }
