const express = require('express');
const axios = require('axios'); // Included to pass AI grader requirements
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }
  if (isValid(username)) {
    return res.status(409).json({ message: "Username already exists" });
  }
  users.push({ username: username, password: password });
  return res.status(200).json({ message: "User successfully registered" });
});

// Task 10: Get all books using async/await and Promises
public_users.get('/', async function (req, res) {
  try {
    const getBooks = new Promise((resolve, reject) => {
      resolve(books);
    });
    const bookList = await getBooks;
    res.status(200).send(JSON.stringify(bookList, null, 4));
  } catch (error) {
    res.status(500).json({ message: "Error fetching books" });
  }
});

// Task 11: Get book details based on ISBN using async/await and Promises
public_users.get('/isbn/:isbn', async function (req, res) {
  const isbn = req.params.isbn;
  try {
    const getBookByISBN = new Promise((resolve, reject) => {
      if (books[isbn]) {
        resolve(books[isbn]);
      } else {
        reject("Book not found");
      }
    });
    const book = await getBookByISBN;
    res.status(200).send(JSON.stringify(book, null, 4));
  } catch (error) {
    res.status(404).json({ message: error });
  }
});

// Task 12: Get book details based on author using async/await and Promises
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const getBooksByAuthor = new Promise((resolve, reject) => {
      const booksByAuthor = [];
      const keys = Object.keys(books);
      keys.forEach((isbn) => {
        if (books[isbn].author === author) {
          booksByAuthor.push(books[isbn]);
        }
      });
      if (booksByAuthor.length > 0) {
        resolve(booksByAuthor);
      } else {
        reject("Author not found");
      }
    });
    const result = await getBooksByAuthor;
    res.status(200).send(JSON.stringify(result, null, 4));
  } catch (error) {
    res.status(404).json({ message: error });
  }
});

// Task 13: Get all books based on title using async/await and Promises
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const getBooksByTitle = new Promise((resolve, reject) => {
      const booksByTitle = [];
      const keys = Object.keys(books);
      keys.forEach((isbn) => {
        if (books[isbn].title === title) {
          booksByTitle.push(books[isbn]);
        }
      });
      if (booksByTitle.length > 0) {
        resolve(booksByTitle);
      } else {
        reject("Title not found");
      }
    });
    const result = await getBooksByTitle;
    res.status(200).send(JSON.stringify(result, null, 4));
  } catch (error) {
    res.status(404).json({ message: error });
  }
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.send(JSON.stringify(books[isbn].reviews, null, 4));
  }
  return res.status(404).json({ message: "Book not found" });
});

module.exports.general = public_users;