// This file manages our in-memory cache.
//  functions for gettign and setting the cache

import { redisClient } from "../config/redis.js";


const DEFAULT_TTL = 1 * 10; // 30 seconds


export async function getCache(key) {
    try {
        let data = await redisClient.get(key)
        if (!data) {
            return null
        }
        return JSON.parse(data)

    } catch (error) {
        console.log("Error in getting cache: ", error?.message)
        return null
    }

}

export async function setCache(key, value, ttl = DEFAULT_TTL) {
    try {
        await redisClient.set(
            key,
            JSON.stringify(value),
            {
                expiration: {
                    type: "EX",
                    value: ttl
                }
            }
        );
        return true;

    } catch (error) {
        console.error('Error setting cache:', error.message);
        return false;
    }

}


export async function deleteCache(key) {
    try {
        await redisClient.del(key);
        return true;

    } catch (error) {
        console.error('Error deleting cache:', error.message);
        return false;
    }
};

export async function clearCache() {
    try {
        console.log("clearing the cache")
        await redisClient.flushDb();
        return true;
    } catch (error) {
        console.log("Error while clearing the cache: ", error?.message)
        return false;
    }
}