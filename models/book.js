const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
    maxLength: [100, "Book Title cannot be more than 100 characters"],
  },
  author: {
    type: String,
    required: [true, "Author is required"],
    trim: true,
    maxLength: [100, "Author name cannot be more than 100 characters"],
  },
  year: {
    type: Number,
    required: [true, "Publication year is required"],
    trim: true,
    min: [1000, "Years must atleast 1000 "],
    max: [new Date().getFullYear(), "Years cannot be in future "],
  },
  createdAt:{
    type:Date,
    default: Date.now,
  }
});

module.exports= mongoose.model('Book', bookSchema)
