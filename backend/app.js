import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config();
const app = express();


//midd
app.use(cors())
app.use(express.json())


const allowedOrigins = ['http://localhost:5173'];

const corsOptions = {
  origin: function (origin, callback) {

    if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}

//db
const PORT = process.env.PORT;
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("successfully connected to db")
     app.listen(PORT, () => {
        console.log('server is running on port:', PORT);
    });

}).catch((err) => console.log("db connection issues", err))






