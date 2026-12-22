import { axiosClient } from '../config/axios.js';
import { deleteCache, getCache, setCache } from './cache.js'



 

export function proxyRequest(origin) {

    return async (req, res) => {
        try {
            // Only cache GET requests
            const isGet = req.method === "GET";

            // Generate unique cache key
            const cacheKey = `${req.method}:${req.originalUrl}:${origin}`;
            // const cacheKey = `${origin}:${method}:${requestPath}`;

            // Check cache
            if (isGet) {
                const cachedData = await getCache(cacheKey);
                console.log("Cache data: ", cachedData)

                if (cachedData) {
                    console.log("CACHE HIT:", cacheKey);

                    res.set("X-Cache", "HIT");

                    return res.status(cachedData?.status)
                        .set(cachedData?.headers)
                        .send(cachedData?.body);
                }
            }

            console.log("CACHE MISS:", cacheKey);

            // Forward request to original API
            const targetUrl =
                `${origin}${req.originalUrl.replace(/^\/api/, "")}`;

            const response = await axiosClient({
                method: req.method,
                url: targetUrl,
                params: req.query,
                data: req.body,
                headers: {
                    "Content-Type": req.headers["content-type"] || "application/json"
                },
                timeout: 10000,
                validateStatus: () => true
            });

            // Store only successful GET responses
            const responseData = {
                status: response.status,
                headers: {
                    "Content-Type":
                        response.headers["content-type"] || "application/json"
                },
                body: response.data
            };

            if (
                isGet &&
                response.status >= 200 &&
                response.status < 300
            ) {
                await setCache(cacheKey, responseData, 1 * 10);
            }

            res.set("X-Cache", "MISS");

            return res
                .status(response.status)
                .set(responseData.headers)
                .send(response.data);

        } catch (error) {
            console.error("Proxy Error:", error.message);

            return res.status(502).json({
                success: false,
                message: "Bad Gateway",
                error: error.message
            });
        }
    }
}

