const express = require('express');
const axios = require('axios');

let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

const API_BASE_URL = 'http://localhost:5000';

// ==========================================
// TASKS 1–4: Synchronous book retrieval
// ==========================================

// Task 1: Get all books
public_users.get('/', function (req, res) {
    return res.status(200).json(books);
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book);
    }

    return res.status(404).json({
        message: 'Book does not exist'
    });
});

// Task 3: Get books by author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;

    const booksByAuthor = Object.values(books).filter(
        book => book.author === author
    );

    return res.status(200).json(booksByAuthor);
});

// Task 4: Get books by title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;

    const booksByTitle = Object.values(books).filter(
        book => book.title === title
    );

    return res.status(200).json(booksByTitle);
});

// ==========================================
// TASK 5: Get book reviews
// ==========================================

public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book.reviews);
    }

    return res.status(404).json({
        message: 'Book does not exist'
    });
});

// ==========================================
// TASK 6: Register a new user
// ==========================================

public_users.post('/register', function (req, res) {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password are required.'
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: 'User already exists!'
        });
    }

    users.push({
        username: username,
        password: password
    });

    return res.status(201).json({
        message: 'User successfully registered. Now you can login'
    });
});

// ==========================================
// TASKS 10–13: Asynchronous book retrieval
// Using Axios and async/await
// ==========================================

// Task 10: Get all books using Axios
public_users.get('/asyncbooks', async function (req, res) {
    try {
        const response = await axios.get(`${API_BASE_URL}/`);
        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving books',
            error: error.message
        });
    }
});

// Task 11: Get book details by ISBN using Axios
public_users.get('/asyncisbn/:isbn', async function (req, res) {
    try {
        const isbn = encodeURIComponent(req.params.isbn);

        const response = await axios.get(
            `${API_BASE_URL}/isbn/${isbn}`
        );

        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(error.response?.status || 500).json({
            message: 'Error retrieving book by ISBN',
            error: error.message
        });
    }
});

// Task 12: Get books by author using Axios
public_users.get('/asyncauthor/:author', async function (req, res) {
    try {
        const author = encodeURIComponent(req.params.author);

        const response = await axios.get(
            `${API_BASE_URL}/author/${author}`
        );

        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(error.response?.status || 500).json({
            message: 'Error retrieving books by author',
            error: error.message
        });
    }
});

// Task 13: Get books by title using Axios
public_users.get('/asynctitle/:title', async function (req, res) {
    try {
        const title = encodeURIComponent(req.params.title);

        const response = await axios.get(
            `${API_BASE_URL}/title/${title}`
        );

        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(error.response?.status || 500).json({
            message: 'Error retrieving books by title',
            error: error.message
        });
    }
});

module.exports.general = public_users;