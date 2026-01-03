import axios from "axios";
import { getCookie } from "../utils/utils";
import { LONG_LIVE_TOKEN } from "../constants/constants";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers:{
        'Accept': 'application/json'
    }
})

// Add a request interceptor
api.interceptors.request.use(function (config) {
    const token = getCookie(LONG_LIVE_TOKEN)
    if(token){
        config.headers.Authorization = token
    }
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
  { synchronous: true, runWhen: () => true}
);