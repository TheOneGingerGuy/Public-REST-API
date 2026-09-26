class ApiError extends error{
    constructor(statusCode, message){
        super(message)
        this.name = 'ApiError'
        this.statusCode = statusCode
    }
    static badRequest(message = 'Bad Request'){
        return new ApiError(400, message)
    }
    static notFound(message = 'Not Found'){
        return new ApiError(404, message)
    }
}

module.exports = ApiError