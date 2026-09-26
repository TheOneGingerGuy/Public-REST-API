const express = require('express')
const path = require('path')
const routes = require('./routes')
const requestLogger = require('./middleware/requestLogger')
const notFound = require('./middleware/notFound')
const errorHandler = require('./middleware/errorHandler')

const app = express()
app.use(requestLogger)
app.use(express.json())

app.use(express.static(path.join(__dirname, '..', 'public')))

app.use('/api/v1', routes)
app.use(notFound)
app.use(errorHandler)

module.exports = app