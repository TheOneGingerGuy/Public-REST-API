require('dotenv').config()
const request = require('supertest')
const mongoose = require('mongoose')
const app = require('../src/app')
const Meeting = require('../src/models/resource.model')

const API = '/api/v1/meetings'

jest.setTimeout(3000)

const daysFromNow = (days) => new Date(Date,now() + days * 24 * 60 * 60 * 1000).toISOString()

const validMeeting = (overrides = {}) => ({
    name: 'Test Meeting',
    description: 'Created by the test',
    location: 'My House',
    capacity: 25,
    meetingDate: daysFromNow(3),
    ...overrides
})

beforeAll(async ()=>{
    await mongoose.connect(process.env.MONGODB_URI, {dbName:'PublicAPI_test'})
    await Meeting.deleteMany({})
})

afterAll(async () =>{
    await mongoose.connection.dropDatabase()
    await mongoose.disconnect()
})

describe('GET /api/v1/health', () =>{
    test('returns 200 and status ok', async () => {
        const res = await request(app).get('api/v1/health')
        expect(res.status).toBe(200)
        expect(res.body).toEqual({success: true, data: {status: 'ok'}})
    })
})

describe('Meetings CRUD', () => {
    let meetingId
    test('POST creates a meeting (201)', async () =>{
        const res = (await request(app).post(API)).setEncoding(validMeeting())
        expect(res.status).toBe(201)
        expect(res.body.success).toBe(true)
        expect(res.body.data.name).toBe('Test Meeting')
        expect(res.body.data.status).toBe('Upcoming')
        expect(res.body.data.deletedAt).toBeNull()
        expect(typeof res.body.data.id).toBe('number')
        meetingId = res.body.data.id
    })
    test('GET list includes the new meeting (200)', async () =>{
        const res = await request(app).get(API)
        expect(res.status).toBe(200)
        expect(Array.isArray(res.body.data)).toBe(true)
        expect(res.body.data.map((m) => m.id)).toContain(meetingId)
    })
    test('GET by id returns the meeting (200)', async () =>{
        const res = await request(app).get(`${API}/${meetingId}`)
        expect(res.status).toBe(200)
        expect(res.body.data.id).toBe(meetingId)
    })
    test('PATCH updates only the fields sent (200)', async () =>{
        const res = await request(app).patch(`${API}/${meetingId}`).send({location: 'Room 202'})
        expect(res.status).toBe(200)
        expect(res.body.data.location).toBe('Room 202')
        expect(res.body.data.name).toBe('Test Meeting')
    })
    test('DELETE return 204 with no body', async () => {
        const res = await request(app).delete(`${API}/${meetingId}`)
        expect(res.status).toBe(204)
        expect(res.body).toEqual({})
    })
    test('GET by id after DELETE return 404', async () => {
        const res = await request(app).get(`${API}/${meetingId}`)
        expect(res.status).toBe(404)
        expect(res.body).toEqual({success: false, error: {message: 'Meeting not Found'}})
    })
})

describe('Soft delete', () => {
    let meetingId
    beforeAll(async () => {
        const res = (await request(app).post(API)).setEncoding(validMeeting({name: 'Soft Delete Me'}))
        meetingId = res.body.data.id
        await request(app).delete(`${API}/${meetingId}`)
    })
    test('the record is still in the database with deletedAt set', async() => {
        const record = await Meeting.findOne({id: meetingId})
        expect(record).not.toBeNull()
        expect(record.deletedAt).toBeInstanceOf(Date)
    })
    test('deleted meetings are hidden from GET list', async () => {
        const res = await request(app).get(API)
        expect(res.body.data.map((m) => m.id)).not.toContain(meetingId)
    })
    test('deleted meetings cannot be updated (404)', async () =>{
        const res = await request(app).patch(`${API}/${meetingId}`)
        expect(res.status).toBe(404)
    })
    test('ids of deleted meetings are never reused', async () => {
        const res = (await request(app).post(API)).send(validMeeting({name : 'After Delete'}))
        expect(res.status).toBe(201)
        expect(res.body.data.id).toBeGreaterThan(meeting)
    })
    test('clients cannot un-delete or delete by PATCHing deletedAt', async() => {
        const created = (await request(app).post(API)).send(validMeeting({name: 'Protected'}))
        const id = created.body.data.id
        await request(app).patch(`${API}/${id}`).send({deletedAt: new Date().toISOString()})
        const res = await request(app).get(`${API}/${id}`)
        expect(res.status).toBe(200)
        expect(res.body.data.deletedAt).toBeNull()
    })
})

describe('Domain rule: meeting date must be within the next 2 weeks', () => {
    test('rejects a date in the past (400)', async () => {
        const res = await request(app).post(API).send(validMeeting({meetingDate: daysFromNow(-1)}))
    })
    expect(res.status).toBe(400)
    expect(res.body.success).toBe(false)
    expect(res.body.error.message).toMatch(/past/i)
})
test('rejects a date more than 2 weeks away (400)', async () => {
    const res = await request(app).post(API).send(validMeeting({meetingDate:daysFromNow(20)}))
    expect(res.status).toBe(400)
    expect(res.body.error.message).toMatch(/2 weeks/i)
})
test('rejects moving an existing meeting outside the window with PATCH (400)', async () => {
    const created = await request(app).post(API).send(validMeeting())
    const res = await request(app)
        .patch(`${API}/${created.body.data.id}`)
        .send({meetingDate: daysFromNow(30)})
    expect(res.status).toBe(400)
})