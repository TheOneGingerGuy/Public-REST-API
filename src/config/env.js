require('dotenv').config()

const REQUIRED = ['NODE_ENV', 'PORT', 'MONGODB_URI', 'JWT_SECRET', 'JWT_EXPIRES_IN']
const missing = REQUIRED.filter(key=> !process.env [key])
const { AUTH } = require('./constants')

if(missing.length > 0){
    console.log(`Missing required environment variables(s): ${missing.join(',')}`)
    process.exit(1)
}

module.exports = {
    nodeEnv : process.env.NODE_ENV,
    port : Number(process.env.PORT),
    mongoUri : process.env.MONGODB_URI,
    isProduction : process.env.NODE_ENV === 'production',
    isTest : process.env.NODE_ENV === 'test',
    jwtSecret : process.env.JWT_SECRET,
    jwtExpiresIn : process.env.JWT_SECRET_IN || AUTH.DEFAULT_JWT_EXPIRES_IN
}