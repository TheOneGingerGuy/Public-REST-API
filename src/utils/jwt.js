const jwt = require('jsonwebtoken')
const { jwtSecret, jwtExpiresIn } = require('../config/env') 
const ApiError = require('./ApiError')

function signToken(user){
    const payload = {sub : String(user._id), role: user.role}
    return jwt.sign(payload, jwtSecret, {expiresIn: jwtExpiresIn})
}

function verifyToken(token){
    try {
        return jwt.verify(token, jwtSecret)
    } catch (err) {
        throw ApiError.unauthorized('Invalid Token')
    }
}
module.exports = {signToken, verifyToken}