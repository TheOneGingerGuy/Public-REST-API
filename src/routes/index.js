const express = require('express')
const resourceRoutes = require('./resource.routes')
const router = express.Router()

router.get('/health', (req,res)=>{
    res.status(200).json({success: true, data:{status:'ok'}})
})

router.use('/meetings', resourceRoutes)

module.exports = router