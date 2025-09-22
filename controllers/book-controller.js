const Book = require("../models/book");
const mongoose = require("mongoose");

const getAllBooks = async (req, res) => {
  console.log("all books called", req.url);
  const Books = await Book.find({});
  res
    .status(200)
    .json({ status: true, message: "Book fetched successfully", data: Books });
};

const getSingleBookById = async (req, res) => {
  console.log("books called by id", req.url);
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid Book ID format",
      });
    }

    const find = await Book.findById(req.params.id);
    console.log("find", find);

    if (find) {
      res.status(200).json({
        status: true,
        message: "Sucessfully fetched Book by id",
        data: find,
      });
    } else {
      res
        .status(400)
        .json({ status: false, message: "No Book find as per the ID" });
    }
  } catch (error) {
    res.status(400).json({
      status: false,
      message: "Invalid Book ID or error occurred",
      error: error.message,
    });
  }
};

const addNewBook = async (req, res) => {
  console.log("add new book called ", req.url);
  const { title, author, year } = req.body;
  try {
    const savedBook = await Book.create({ title, author, year });
    res.status(201).json({
      status: true,
      message: "Sucessfully Created New Book",
      data: savedBook,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateBookById = async (req, res) => {
  console.log("delete book called by id", req.url);

  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid Book ID format",
      });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body, 
      {
        new: true, 
        runValidators: true,
      }
    );
    console.log("find", updatedBook);

    if (updatedBook) {
      res.status(200).json({
        status: true,
        message: "Sucessfully updated Book by id",
        data: updatedBook,
      });
    } else {
      res
        .status(400)
        .json({ status: false, message: "No Book find as per the ID" });
    }
  } catch (error) {
    res.status(400).json({
      status: false,
      message: "Invalid Book ID or error occurred",
      error: error.message,
    });
  }
};

const deleteBookById = async (req, res) => {
  console.log("delete book called by id", req.url);

  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid Book ID format",
      });
    }

    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    console.log("find", deletedBook);

    if (deletedBook) {
      res.status(200).json({
        status: true,
        message: "Sucessfully Deleted Book by id",
        data: deletedBook,
      });
    } else {
      res
        .status(400)
        .json({ status: false, message: "No Book find as per the ID" });
    }
  } catch (error) {
    res.status(400).json({
      status: false,
      message: "Invalid Book ID or error occurred",
      error: error.message,
    });
  }
};

module.exports = {
  getAllBooks,
  getSingleBookById,
  addNewBook,
  updateBookById,
  deleteBookById,
};
