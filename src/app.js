
const express = require('express');
const app = express();
app.use(express.json());

function validateNumbers(a, b) {
  return typeof a === 'number' && typeof b === 'number';
}

app.post('/add', (req, res) => {
  const { a, b } = req.body;
  if (!validateNumbers(a, b)) return res.status(400).json({ error: 'a and b must be numbers' });
  res.json({ result: a + b });
});

app.post('/subtract', (req, res) => {
  const { a, b } = req.body;
  if (!validateNumbers(a, b)) return res.status(400).json({ error: 'a and b must be numbers' });
  res.json({ result: a - b });
});

app.post('/multiply', (req, res) => {
  const { a, b } = req.body;
  if (!validateNumbers(a, b)) return res.status(400).json({ error: 'a and b must be numbers' });
  res.json({ result: a * b });
});

app.post('/divide', (req, res) => {
  const { a, b } = req.body;
  if (!validateNumbers(a, b)) return res.status(400).json({ error: 'a and b must be numbers' });
  if (b === 0) return res.status(400).json({ error: 'division by zero' });
  res.json({ result: a / b });
});

module.exports = app;
