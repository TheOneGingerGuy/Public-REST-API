function requestLogger(req,res,next){
    const start = Date.now()
    res.on('close',()=>{
        const duration = Date.now() - start
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`)
    })
    next()
}
module.exports = requestLogger