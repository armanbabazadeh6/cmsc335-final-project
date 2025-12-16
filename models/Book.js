const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: String,
    coverUrl: String,
    userComment: String 
});

module.exports = mongoose.model('Book', bookSchema);