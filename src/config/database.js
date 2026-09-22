const mongoose = require('mongoose')
const {mongoUri} = require('./env')

let listenersAttached = false

function acttachListeners(){
    if(listenersAttached) return;
    listenersAttached = true
    
    mongoose.connection.on('connected', ()=>{
        console.log(`MongoDB Connected: ${mongoose.connection.name}`)
    })
    mongoose.connection.on('error', (err)=>{
        console.log(`Error: ${err.message}`)
    })
    mongoose.connection.on('disconnected', ()=>{
        console.log(`MongoDB Disconnected`)
    })

}
async function connectDatabase(uri = mongoUri){
    mongoose.set('strictQuery', true)
    acttachListeners()

    try {
        await mongoose.connect(uri,{
            serverSelectionTimeoutMS: 10000,
        })
    } catch (err) {
        console.log(`Could not connect to the MongoDB: ${err.message}`)
        process.exit(1)
    }
}
async function disconnectDatabase() {
    await mongoose.connection.close()
}
function isConnected(){
    return mongoose.connection.readyState === 1
}
module.exports = {connectDatabase, disconnectDatabase, isConnected}

