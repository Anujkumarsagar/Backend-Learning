import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import { connectRedis } from '../config/redis.js'
import { proxyRequest } from './proxy.js' 
let app = express()
app.use(express.json())

export const startServer = async (port , origin) => {
    try {
        // Connect Redis before starting the server
        await connectRedis();

        app.use('/api', proxyRequest(origin));

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}
