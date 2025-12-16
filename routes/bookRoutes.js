const express = require('express');
const router = express.Router();
const axios = require('axios');
const Book = require('../models/Book');


router.get('/', (req, res) => {
    res.render('index', { books: null, error: null });
});


router.post('/search', async (req, res) => {
    const query = req.body.title;
    try {
        
        const apiUrl = `https://openlibrary.org/search.json?q=${query}&limit=5`;
        const response = await axios.get(apiUrl);
        const books = response.data.docs;
        res.render('index', { books: books, error: null });
    } catch (err) {
        console.error(err);
        res.render('index', { books: null, error: 'Error fetching data from API' });
    }
});


router.post('/add', async (req, res) => {
    const { title, author, cover_i, comment } = req.body;
    
   
    const coverUrl = cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg` : '';

    await Book.create({ 
        title, 
        author, 
        coverUrl, 
        userComment: comment 
    });
    
    res.redirect('/books/wishlist');
});


router.get('/wishlist', async (req, res) => {
    try {
        const myBooks = await Book.find();
        res.render('wishlist', { myBooks });
    } catch (err) {
        console.error(err);
        res.send("Error retrieving books");
    }
});

module.exports = router;