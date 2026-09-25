const express = require('express')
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
    max:[()=> new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), 'Date canot be more than 2 weeks away']
  },
  status: { type: String, default: 'Upcoming' },
  meetingFinishedAt: { type: Date, default: null }
}, { timestamps: true })

const Meeting = mongoose.model("Meeting", meetingSchema)
const app = express()
app.use(express.json())

let meetings = [{}]

let nextId = 1

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

// GET all meetings
app.get('/meetings', async (req, res) => {
  try {
    const meetings = await Meeting.find({})
    res.status(200).json(meetings)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET one meeting
app.get('/meetings/:id', async (req, res) => {
  try {
    const meeting = await Meeting.findOne({ id: req.params.id })
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting Not Found' })
    }
    res.status(200).json(meeting)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// CREATE meeting
app.post('/meetings', async (req, res) => {
  try {
    const meeting = await Meeting.create({ id: nextId++, ...req.body })
    res.status(201).json(meeting)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// UPDATE meeting
app.patch('/meetings/:id', async (req, res) => {
  try {
    const meeting = await Meeting.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    )
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting Not Found' })
    }
    res.status(200).json(meeting)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// DELETE meeting
app.delete('/meetings/:id', async (req, res) => {
  try {
    const meeting = await Meeting.findOneAndDelete({ id:req.params.id })
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting Not Found' })
    }
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
// PUT
app.put('/meetings/:id',(req,res)=>{
  const userId = parseInt(req.params.id)
  const userIndex = meetings.findIndex(m => m.id === userId)
  if (userIndex === -1){
    return res.status(404).json({error: 'Meeting Not Found'})
  }
})
module.exports = app