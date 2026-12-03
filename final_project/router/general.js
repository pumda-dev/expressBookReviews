const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password required."
        });
    }

    if (!isValid(username)) {
        return res.status(409).json({
            message: "Username already exists"
        });
    }

    users.push({
        username: username,
        password: password
    });

    return res.status(200).json({
        message: "User registered successfully."
    });
});


public_users.get('/', function (req, res) {
    return res.type('json').send(JSON.stringify(books, null, 4));
});


public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (!books[isbn]) {
        return res.status(404).json({
            message: "Book not found"
        });
    }
    return res.json(books[isbn]);
});


public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;

    const results = Object.values(books).filter(
        book => book.author === author
    );

    return res.json(results);
});


public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;

    const results = Object.values(books).filter(
        book => book.title === title
    );

    return res.json(results);
});


public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (!books[isbn]) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    return res.json(books[isbn].reviews);
});


const getAllBooks = async () => {
    const response = await axios.get('http://localhost:5000/');
    return response.data;
};


const getBooksByISBN = async (isbn) => {
    const response = await axios.get(
        `http://localhost:5000/isbn/${encodeURIComponent(isbn)}`
    );
    return response.data;
};


const getBooksByAuthor = async (author) => {
    const response = await axios.get(
        `http://localhost:5000/author/${encodeURIComponent(author)}`
    );
    return response.data;
};


const getBooksByTitle = async (title) => {
    const response = await axios.get(
        `http://localhost:5000/title/${encodeURIComponent(title)}`
    );
    return response.data;
};

module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBooksByISBN = getBooksByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;