require('dotenv').config()
const express=require("express")
const mongoose = require('mongoose')
const bodyParser = require('body-parser');
const cors=require("cors")
const path=require('path')
const PORT=process.env.PORT||4000

const app=express()


app.use(cors())
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json({extended:true}))
app.use('/api/printer',require('./routes/print.routes.js'))

async function start(){
  try {
    await mongoose.connect(process.env.MONGODB_URI,{
      useNewUrlParser: true,
      useUnifiedTopology: true
    })
    app.listen(PORT,()=>console.log(`Server has been started at ${PORT}`)
    )
  } catch (error) {
    console.log('SErver error',error.message)
    process.exit(1)
  }
}

start()




