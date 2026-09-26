const express = require('express')
const controller = require('../controllers/resource.controller')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

router.get('/', asyncHandler(controller.getAllMeetings))
router.get('/:id', asyncHandler(controller.getMeetingById))
router.post('/', asyncHandler(controller.createMeeting))
router.put('/:id', asyncHandler(controller.replaceMeeting))
router.patch('/:id', asyncHandler(controller.updateMeeting))
router.delete('/:id', asyncHandler(controller.deleteMeeting))

module.exports = router