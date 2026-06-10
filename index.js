const express = require("express")
const path = require('path')
const cookieparser = require('cookie-parser')
const {connectMongoDb} = require('./connect.js')
const URL = require('./models/url.js')
const {} = require('./service/auth.js')
const urlRoute = require('./routes/route')
const staticRoute = require('./routes/staticRoutes.js')
const userRoute = require('./routes/user.js')
const User = require("./models/user.js")
const {checkForAuthentication, restrictTo} = require("./middleware/auth.js")

const app = express()

app.set('view engine', 'ejs')

app.set('views', path.resolve('./views'))

app.use(express.json())
app.use(cookieparser())
app.use(checkForAuthentication)

app.use(express.urlencoded({extended : false }))

connectMongoDb('mongodb://localhost:27017/url-shortener')
.then(()=>console.log("MongoDb connected!"))

app.use('/url',restrictTo(['NORMAL', 'ADMIN']), urlRoute)
app.use('/user', userRoute)
app.use('/', staticRoute)

app.get('/test', async(req, res)=>{
    const allUrls = await URL.find({})
    return res.render('home',{
        urls : allUrls
    })
})

app.get('/url/:shortId', async(req, res)=>{
    const shortId = req.params.shortId
    const entry = await URL.findOneAndUpdate({
        shortId
    },{$push:{
        visitHistory : {
            timestamps : Date.now()
        }
    }})
      if (!entry) {
        return res.status(404).send("Short URL not found");
    }
    res.redirect(entry.redirectURL)
})

app.listen(5000,()=>{console.log("server connected!")})