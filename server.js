require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());


const port = process.env.port;

app.get('/', (req, res) => res.send('My week 2 API'));

app.post('/user', (req, res) => {
const {name, email} = req.body;
if(!name || !email) return res.status(400).json({ error: 'Missing filed'});
res.status(201).json({message: `Hello, ${name}` });
});

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  res.send(`User ${id} profile`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});


