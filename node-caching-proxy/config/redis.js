
import 'dotenv/config';
import { createClient } from 'redis';

export const redisClient = createClient({
    url: process.env.REDISCLIENTURL
});

redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err.message);
});

redisClient.on('connect', () => {
    console.log('Connecting to Redis...');
});

redisClient.on('ready', () => {
    console.log('Redis client connected successfully');
});

export const connectRedis = async () => {
    try {
        if (!redisClient.isOpen) {
            await redisClient.connect();
        }

        return redisClient;
    } catch (error) {
        console.error('Redis connection failed:', error.message);
        throw error;
    }
};
