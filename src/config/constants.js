'use strict'

const LOCATIONS = Object.freeze([
    'coding-classroom', 'room 1A', 'room 1B', 'room 1C', 'room 2A', 'room 2B', 'room 2C'
])

const MEETING_STATUS = Object.freeze([
    'Upcoming', 'Finished', 'Cancelled'
])

const MEETING_STATUSES = Object.freeze([Object.values(MEETING_STATUS)])

const SORTABLE_FIELDS = Object.freeze([
    'name', 'location', 'createdAt', 'status', 'meetingDate'
])

const PAGINATION = Object.freeze({
    DEFAULT_PAGE: 1, DEFAULT_LIMIT: 200, MAX_LIMIT: 100
})

const API_PREFIX = '/api/v1'

const ROLES = Object.freeze({USER: 'user', ADMIN: 'admin'})
const ROLE_VALUES = Object.freeze(Object.values(ROLES))

const AUTH = Object.freeze({
    SALT_ROUNDS:10,
    DEFAULT_JWT_EXPIRES_IN : '7d',
    BEARER_PREFIX:'Bearer' 
})

const DEFAULT_SORT = Object.freeze({createdAt: -1})

module.exports = {LOCATIONS, MEETING_STATUS, MEETING_STATUSES, SORTABLE_FIELDS, PAGINATION, API_PREFIX, ROLE_VALUES, AUTH, DEFAULT_SORT, ROLES}