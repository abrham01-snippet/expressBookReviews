const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// Task 1: Get all books
public_users.get('/', function (req, res) {
    return res.send(JSON.stringify(books, null, 4));
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book);
    } else {
        return res.status(404).json({
            message: 'Book does not exist'
        });
    }
});

// Task 3: Get books by author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const booksByAuthor = [];

    const keys = Object.keys(books);

    keys.forEach((isbn) => {
        if (books[isbn].author === author) {
            booksByAuthor.push(books[isbn]);
        }
    });

    return res.status(200).json(booksByAuthor);
});

// Task 4: Get books by title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const booksByTitle = [];

    const keys = Object.keys(books);

    keys.forEach((isbn) => {
        if (books[isbn].title === title) {
            booksByTitle.push(books[isbn]);
        }
    });

    return res.status(200).json(booksByTitle);
});

// Task 5: Get book reviews based on ISBN
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book.reviews);
    } else {
        return res.status(404).json({
            message: 'Book does not exist'
        });
    }
});

// Task 6: Register a new user
public_users.post('/register', function (req, res) {
    const username = req.body.username;
    const password = req.body.password;

    // Check whether username and password are provided
    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password are required.'
        });
    }

    // Check whether the username already exists
    if (isValid(username)) {
        return res.status(409).json({
            message: 'User already exists!'
        });
    }

    // Register the new user
    users.push({
        username: username,
        password: password
    });

    return res.status(201).json({
        message: 'User successfully registered. Now you can login'
    });
});

module.exports.general = public_users;