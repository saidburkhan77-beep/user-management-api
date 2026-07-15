import express from 'express'
import { config } from 'dotenv'
import  {router}  from './router/router.js'
config()
const port = Number(process.env.PORT )

import { connectDB } from './config/config.js'
await connectDB()

const app = express()
app.use(express.json())
app.use('/',router)



app.listen(port,()=>{console.log(`Server is running ${port}`)})