const express = require('express')
const controller = require('../controllers/resource.controller')
const asyncHandler = require('../utils/asyncHandler')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

router.get('/', asyncHandler(controller.getAllMeetings))
router.get('/:id', asyncHandler(controller.getMeetingById))
router.post('/', requireAuth, asyncHandler(controller.createMeeting))
router.put('/:id', requireAuth, asyncHandler(controller.replaceMeeting))
router.patch('/:id', requireAuth, asyncHandler(controller.updateMeeting))
router.delete('/:id', requireAuth, asyncHandler(controller.deleteMeeting))

module.exports = router