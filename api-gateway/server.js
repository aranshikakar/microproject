const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/books', async (req, res) => {
  try {
    const response = await axios.get('http://book-service:3001/books');
    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error fetching books');
  }
});

app.post('/books', async (req, res) => {
  try {
    const response = await axios.post(
      'http://book-service:3001/books',
      req.body
    );
    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Error adding book');
  }
});


app.listen(3000, () => {
  console.log('API Gateway running on port 3000');
});
