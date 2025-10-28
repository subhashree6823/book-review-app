const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createBook, getBooks, getBook, updateBook, deleteBook } = require('../controllers/bookController');

router.post('/', auth, createBook);
router.get('/', getBooks);
router.get('/:id', getBook);
router.put('/:id', auth, updateBook);
router.delete('/:id', auth, deleteBook);

module.exports = router;
