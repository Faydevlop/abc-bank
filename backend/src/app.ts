import express from "express"
import cors from "cors"

import {env} from "./config/env.config"
import router from "./routes"

import{logger} from "./middlewares/logger.middleware"
import { notFound } from "./middlewares/notFound.middleware"
import {errorMiddleware} from "./middlewares/error.middleware"

const app = express()

//middleware
app.use(logger)
app.use(notFound)
app.use(errorMiddleware)


// global middlware 
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


// API Routes 
app.use("/api/v1",router)


app.listen(env.PORT,()=>{
    console.log(`Server is running on port:${env.PORT}`)
})

export default app