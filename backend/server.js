import express from 'express';
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from 'cookie-parser';

import {connectdb} from './config/db.js'
import authroutes from './routes/authroutes.js'


dotenv.config();

// Create Express app
const app = express();

const allowedOrigins = ['http://localhost:3000']

app.use(express.json()); //allows us to accept json data in the body
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true}));

//api
app.use("/api/auth", authroutes)


const PORT=process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('Server is working');
});

// Listen for requests
app.listen(PORT, () => {
  connectdb();
  console.log("Server running on http://localhost:"+PORT);
});
