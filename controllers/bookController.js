const Book = require('../models/Book');

exports.createBook = async (req, res) => {
  try {
    const book = new Book({ ...req.body, user: req.user._id });
    await book.save();
    res.status(201).json(book);
  } catch(err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate('user', 'username email');
    res.json(books);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('user', 'username email');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch(err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
