import { api } from "./api";

const getUsersPageAPI = (params) => {
    return api("GET", "users", params);
};

// Add New User
const addUserNewAPI = (UserNew) => {
    return api("POST", "users", UserNew);
};

// Delete User
const deleteUserAPI = (id) => {
    let url = "users/" + id;
    return api("DELETE", url, null);
};

// Update User
const updateUserAPI = (id, UserUpdate) => {
    let url = "users/" + id;
    return api("PUT", url, UserUpdate);
};

const profileUpdateAPI = (formData) => {
    const url = `users/user/profile`;

    return api("PUT", url, formData);
};

const changePasswordAPI = (formData) => {
    let url = "users/user/change-password";
    return api("PUT", url, formData);
};

export {
    getUsersPageAPI,
    addUserNewAPI,
    deleteUserAPI,
    updateUserAPI,
    profileUpdateAPI,
    changePasswordAPI,
};
