import axios from "axios";

export const axiosRequest = axios.create();
axiosRequest.defaults.baseURL = 'https://fakestoreapi.com';
axiosRequest.interceptors.response.use(
    (response) => {
        return response;
    },
    err => {
        let errorMessage = "Something went wrong";
        if (axios.isAxiosError(err)) {
            // console.log("Axios error", err)
            errorMessage = err.response?.data || err.message;
        } else if (err instanceof Error) {
            // console.log(err.message);
            errorMessage = err.message;
        } else {
            // console.log(err);
            errorMessage = String(err);
        }
        localStorage.setItem("lastError", errorMessage);
        return {data: "Error " + err}
    })