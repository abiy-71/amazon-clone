import axios from 'axios';

export const axiosInstance = axios.create({
    // local instance of firebase function
//   baseURL: "http://127.0.0.1:5001/clone-f3fd3/us-central1/api",

  // deployed version of amazon server on render.com
  baseURL: "https://amazon-api-deploy-bmlq.onrender.com/",
});