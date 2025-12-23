const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)

  .then(() => console.log('Book DB Connected'));

const Book = mongoose.model('Book', {
  title: String,
  author: String,
  available: Boolean
});

app.post('/books', async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.send(book);
});

app.get('/books', async (req, res) => {
  res.send(await Book.find());
});

app.listen(3001, () => {
  console.log('Book Service running on port 3001');
});
