import express from 'express'
import http from 'http'
import dotenv from 'dotenv'
import messageRouter from './routes/message_route';

dotenv.config()

const PORT = process.env.PORT || 3000

const app = express()
const server = http.createServer(app)
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Hi!! from server side")
})

app.use('/api',messageRouter);

server.listen(PORT,()=>{
    console.log(`The server is listening at port ${PORT}`);
})
