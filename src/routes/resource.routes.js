const express = require('express')
const controller = require('../controllers/resource.controller')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

router.get('/', asyncHandler(controller.getAllMeetings))
router.get('/:id', asyncHandler(controller.getMeetingById))
router.get('/', asyncHandler(controller.createMeeting))
router.get('/:id', asyncHandler(controller.replaceMeetings))
router.get('/:id', asyncHandler(controller.updateMeeting))
router.get('/:id', asyncHandler(controller.deleteMeeting))

module.exports = router