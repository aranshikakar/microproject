const express = require('express');
const app = express();

app.use(express.json());

let issues = [];

app.post('/issue', (req, res) => {
  issues.push(req.body);
  res.send({ message: 'Book Issued' });
});

app.get('/issue', (req, res) => {
  res.send(issues);
});

app.listen(3003, () => {
  console.log('Issue Service running on port 3003');
});
