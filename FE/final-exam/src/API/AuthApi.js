import { api } from "./api";

const loginAPI = (loginForm) => {
    return api("POST", "auth/login", loginForm);
};

const registerAPI = (registerForm) => {
    return api("POST", "auth/register", registerForm);
};

const checkUsernameAPI = (username) => {
    return api("GET", "auth/check-username", username);
};

const checkEmailAPI = (email) => {
    return api("GET", "auth/check-email", email);
};

export { loginAPI, registerAPI, checkEmailAPI, checkUsernameAPI };
