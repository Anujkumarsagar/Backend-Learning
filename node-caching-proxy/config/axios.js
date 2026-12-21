
import axios from 'axios';

export const axiosClient = axios.create({
    baseURL: process.env.TARGET_API_URL,

    timeout: 10000,

    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Request interceptor
axiosClient.interceptors.request.use(
    (config) => {
        console.log(
            `Proxy Request: ${config.method?.toUpperCase()} ${config.url}`
        );

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
axiosClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error(
            'Axios API Error:',
            error.response?.status || error.message
        );

        return Promise.reject(error);
    }
);
