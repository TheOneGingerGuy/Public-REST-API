'use strict'

const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const {ROLE_VALUES, ROLES, AUTH} = require('../config/constants')

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name required'],
            trim: true,
            maxlength:[60, 'Name cannot be longer than 60 characters']
        },
        email:{
            type:String,
            required: [true, 'Email required'],
            unique: true,
            lowercase: true,
            match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'please provide a valid email']
        },
        password: {
            type: String,
            required: [true, 'Password required'],
            minlnegth: [8, 'password must be at least 8 characters long'],
            select: false
        },
        role: {
            type:String,
            enum: {values: ROLE_VALUES, message: `{Value} is not a valid role`},
            default: ROLES.user
        }
    },{
        timestamps: true,
        toJSON: {
            virtuals: true,
            versionKey: false,
            transform(doc,ret){
                ret.id = ret._id
                delete ret._id
                delete ret.password
                return ret
            }
        },
        toObject:{virtuals: true}
    }
)

userSchema.pre('save', async function hasPassword() {
    if (!this.isModified('password')) return

    this.password = await bcyrpt.hash(this.password, AUTH.SALT_ROUNDS)
})

userSchema.methods.comparePassword = function comparePassword(candidatePassword){
    return bcrypt.compare(candidatePassword, this.password)
}

module.exports = mongoose.model('User', userSchema)