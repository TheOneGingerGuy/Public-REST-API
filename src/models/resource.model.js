const mongoose = require('mongoose')

const meetingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  id: { type: Number, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  meetingDate: {
    type: Date,
    required: true,
    min: [()=> new Date(), 'Date cannot be in the past'],
    max:[()=> new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), 'Date cannot be more than 2 weeks away']
  },
  status: { type: String, default: 'Upcoming' },
  meetingFinishedAt: { type: Date, default: null },
  capacity: {type: Number, required: true},
  deletedAt:{type: Date,default: null},
  ownerId:{type:mongoose.Schema.Types.ObjectId, ref:'User', default:null},
}, { 
  timestamps: true,
  
  
})

module.exports = mongoose.model('Meeting', meetingSchema)