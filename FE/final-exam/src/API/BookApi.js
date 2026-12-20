import { api } from "./api";

const getBooksPageAPI = (params) => {
    return api("GET", "books", params);
};

const getBookAPI = (bookId) => {
    let url = "books/" + bookId;
    return api("GET", url, null);
};

const getFeaturedBooksAPI = () => {
    return api("GET", "books/featured", null);
};
// Add New book
const addBookNewAPI = (bookNew) => {
    return api("POST", "books", bookNew);
};

// Delete book
const deleteBookAPI = (id) => {
    let url = "books/" + id;
    return api("DELETE", url, null);
};

// Update book
const updateBookAPI = (id, bookUpdate) => {
    let url = "books/" + id;
    return api("PUT", url, bookUpdate);
};
export {
    getBooksPageAPI,
    addBookNewAPI,
    deleteBookAPI,
    updateBookAPI,
    getBookAPI,
    getFeaturedBooksAPI,
};
