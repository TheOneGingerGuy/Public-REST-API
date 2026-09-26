function errorHandler(err, req, res, next){
    let status = err.statusCode || err.status || 500
    let message = err.message || 'Something went Wrong'


    if(err.name === 'ValidationError'){
        statusCode = 400
    } 

    if(err.name === 'CastError'){
        statusCode = 400
        message = `Invalid value for ${err.path}`
    }

    if(err.type === 'entity.parse.failed'){
        message = 'Request body is not valid JSON'
    } 

    if(statusCode >= 500){
        console.error(err)
    }

    res.status(statusCode).json({
        success: false,
        error: {message}
    })
}

module.exports = errorHandler