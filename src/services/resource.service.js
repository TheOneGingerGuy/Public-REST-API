const Meeting = require('../models/resource.model')
const ApiError = require('../utils/ApiError')
const NOT_DELETED = {deletedAt: null}

function removeProtectedFields(data = {}) {
    const {id, _id, createdAt, updatedAt, ...rest} = data
    return rest
}

async function getAllMeetings() {
    return Meeting.find({})
}

async function getMeetingById(id) {
    const meeting = await Meeting.findOne({id})
    if (!meeting) throw ApiError.notFound('Meeting Not Found')
    return meeting
}

async function createMeeting(data) {
    const last = await Meeting.findOne().sort({id:-1})
    const nextId = last ? last.id + 1 : 1
    return Meeting.create({...removeProtectedFields(data), id:nextId})
}

async function updateMeeting(id, changes) {
    const {createdBy, ...allowed} =removeProtectedFields(changes)
    const meeting = await Meeting.findOneAndUpdate(
        {id},
        allowed,
        {returnDocument: 'after', runValidators: true}
    )
    if (!meeting) throw ApiError.notFound('Meeting Not Found')
    return meeting
}

async function replaceMeeting(id, data) {
    const meeting = await getMeetingById(id)
    const {name, description, location, meetingDate, capacity, status, meetingFinishedAt} = data
    meeting.set({
        name,
        description,
        location,
        meetingDate,
        capacity,
        status: status ?? 'Upcoming',
        meetingFinishedAt: meetingFinishedAt ?? null
    })
    await meeting.save()
    return meeting
}

async function deleteMeeting(id) {
    const meeting = await Meeting.findOneAndUpdate(
        {id, ...NOT_DELETED},
        {deletedAt: new Date()},
        {returnDocument: 'after'}
    )
    if (!meeting) throw ApiError.notFound('Meeting Not Found')
}
module.exports = {
    getAllMeetings,
    getMeetingById,
    createMeeting,
    updateMeeting,
    replaceMeeting,
    deleteMeeting
}