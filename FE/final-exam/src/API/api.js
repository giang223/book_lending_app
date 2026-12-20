import axios from "axios";

const axiosClient = axios.create({
    baseURL: "http://localhost:8085/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
});

axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        if (config.data instanceof FormData) {
            if (config.headers.delete) {
                config.headers.delete("Content-Type");
            } else {
                delete config.headers["Content-Type"];
            }
        }

        return config;
    },
    (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("cartItems");

            const isAuthPage = ["/login", "/register", "/"].includes(
                window.location.pathname,
            );
            if (!isAuthPage) {
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    },
);

export const api = (method, endpoint, payload = null) => {
    const config = {
        method,
        url: endpoint,
    };

    if (method.toUpperCase() === "GET") {
        config.params = payload;
    } else if (payload !== null) {
        config.data = payload;
    }

    return axiosClient(config)
        .then((response) => response.data)
        .catch((error) => {
            console.error("API Error:", error.response?.data || error.message);
            throw error;
        });
};
