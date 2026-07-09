require('dotenv').config()

module.exports = {
  port:      process.env.PORT       || 5000,
  nodeEnv:   process.env.NODE_ENV   || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',

  db: {
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT) || 3306,
    name:     process.env.DB_NAME     || 'hms',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
  },

  jwt: {
    secret:    process.env.JWT_SECRET     || 'fallback_dev_secret_change_in_production',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
}
