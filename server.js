// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get('/api/intern', (req, res) => {
  res.json({
    name: 'Sharanya',
    referralCode: 'sharanya2025',
    donations: 1500
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

