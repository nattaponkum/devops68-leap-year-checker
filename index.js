const express = require('express');
const app = express();

app.get('/check', (req, res) => {
  const { year } = req.query;
  if (!year) return res.status(400).json({ error: 'Missing year parameter' });
  
  const y = parseInt(year);
  if (isNaN(y)) return res.status(400).json({ error: 'Year must be integer' });
  
  const isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  res.json({ year: y, isLeapYear: isLeap });
});

app.listen(3016, () => console.log('Leap Year Checker API on port 3016'));
