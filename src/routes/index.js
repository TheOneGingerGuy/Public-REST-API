const express = require('express')
const resourceRoutes = require('./resource.routes')
const authRoutes = require ('./auth.routes')

const router = express.Router()

router.get('/health', (req,res)=>{
    res.status(200).json({success: true, data:{status:'ok'}})
})

router.use('/meetings', resourceRoutes)
router.use('/auth', authRoutes)

module.exports = router