const {connectDatabase, disconnectDatabase} = require('./config/database')
const {port} = require('./config/env')
const app = require('./app')

async function start() {
    await connectDatabase()
    const server = app.listen(port,()=> console.log(`Listening on Port: ${port}`))
}
start()

async function stop() {
    await disconnectDatabase()
}