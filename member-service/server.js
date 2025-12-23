const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)

  .then(() => console.log('Member DB Connected'));

const Member = mongoose.model('Member', {
  name: String,
  email: String
});

app.post('/members', async (req, res) => {
  const member = new Member(req.body);
  await member.save();
  res.send(member);
});

app.get('/members', async (req, res) => {
  res.send(await Member.find());
});

app.listen(3002, () => {
  console.log('Member Service running on port 3002');
});
