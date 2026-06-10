const express = require("express")
const { handleNewUrl, handleGetAnalytics } = require('../controller/controller.js') 

const router = express.Router()

router.post('/', handleNewUrl)
router.get('/analytics/:shortId', handleGetAnalytics)

module.exports = router