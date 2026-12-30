const express = require('express');
const app = express();

app.use(express.json()); const path = require('path');

// Serve the frontend
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// Health Check
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

// Pair Init
app.post('/pair/init', (req, res) => {
  // Session creation logic
  res.status(200).json({ sessionId: 'session_123', nonce: 'nonce_abc' });
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Server running');
});
