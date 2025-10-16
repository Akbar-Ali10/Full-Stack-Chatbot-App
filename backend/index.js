import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import cors from 'cors'
import chatbotRoute from './routes/chatbot.route.js'

const app = express();

dotenv.config();

const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to Mongodb");

    })
    .catch((eror) => {
        console.log("error connecting to Mongodb", eror)
    })


app.use("/bot/v1", chatbotRoute)    



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);

})