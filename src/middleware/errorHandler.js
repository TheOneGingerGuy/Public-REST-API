function errorHandler(err, req, res, next){
    let status = err.statusCode || err.status || 500
    let message = err.message || 'Something went Wrong'
    if(err.name === 'ValidationError') status = 400
    if(err.name === 'CastError'){
        status = 400
        message = `Invalid value for ${err.path}`
    }
    if (err.type === 'entity.parse.failed') message = 'Request body is not valid JSON'
    if(status >= 500) console.error(err)
    res.status(status).json({error:message})
}

module.exports = errorHandler