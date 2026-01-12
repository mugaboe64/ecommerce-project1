import axios from "axios";

const instance = axios.create({
  baseURL: "https://dummyjson.com",
});

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log(error);
    throw error;
  }
);

export default instance;
