const {connectDatabase, disconnectDatabase} = require('./config/database')
const {port} = require('./config/env')
const app = require('./app')
const {API_PREFIX} = require('./config/constants')

async function start() {
    await connectDatabase()
    const server = app.listen(port,()=> console.log(`Server running at http://localhost:${port}`))

    const shutdown = (signal) => {
        console.log(`\n${signal} received, shutting down`)

        const force = setTimeout(()=>{
            console.error("FORCING EXIT AFTER 10s")
            process.exit(1)
        },10000)
        force.unref()

        server.close(async ()=>{
            await disconnectDatabase()
            console.log("Shutdown complete")
            process.exit(0)
        })

        process.on('SIGTERM', ()=> shutdown('SIGTERM'))
        process.on('SIGINT', ()=> shutdown('SIGINT'))
    }
}
start()