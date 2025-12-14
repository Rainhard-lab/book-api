const express = require('express');
const validateBook = require('../middleware/validateBook');

const router = express.Router();

let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt & David Thomas' },
];

router.get('/', (req, res) => {
  res.json(books);
});

router.post('/', validateBook, (req, res, next) => {
  try {
    const { title, author } = req.body;
    const nextId = books.length ? Math.max(...books.map((book) => book.id)) + 1 : 1;
    const newBook = { id: nextId, title, author };

    books.push(newBook);
    res.status(201).json(newBook);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

router.put('/:id', validateBook, (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const index = books.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const { title, author } = req.body;
  books[index] = { id, title, author };

  res.json(books[index]);
});

router.delete('/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const index = books.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
