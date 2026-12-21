import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import { connectRedis } from '../config/redis.js'
import { proxyRequest } from './proxy.js'
let PORT = process?.env?.PORT
let app = express()
app.use(express.json())

const startServer = async () => {
    try {
        // Connect Redis before starting the server
        await connectRedis();

        app.use('/api', proxyRequest);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}

startServer()