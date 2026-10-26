const meetingService = require('../services/resource.service')
const {parsePagination, parseSort, buildMeta, buildPlantFilter} = require('../utils/queryFeatures.js')

async function getAllMeetings(req,res) {
    const meetings = await meetingService.getAllMeetings()
    res.status(200).json({success: true, data:meetings})
}

async function getMeetingById(req,res) {
    const meeting = await meetingService.getMeetingById(req.params.id)
    res.status(200).json({success: true, data:meeting})
}

async function createMeeting(req,res) {
    const meeting = await meetingService.createMeeting(req.body)
    res.status(201).json({success: true, data:meeting})
}

async function updateMeeting(req,res) {
    const meeting = await meetingService.updateMeeting(req.params.id ,req.body)
    res.status(200).json({success: true, data:meeting})
}

async function replaceMeeting(req,res) {
    const meeting = await meetingService.replaceMeeting(req.params.id, req.body)
    res.status(200).json({success: true, data:meeting})
}

async function deleteMeeting(req,res) {
    await meetingService.deleteMeeting(req.params.id)
    res.status(204).send()
}

module.exports = {
    getAllMeetings,
    getMeetingById,
    createMeeting,
    updateMeeting,
    replaceMeeting,
    deleteMeeting
}