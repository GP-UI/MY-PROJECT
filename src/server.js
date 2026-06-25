const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());   // ✅ allow requests from Angular (http://localhost:4200)

// Submit new message
app.post('/submit', (req, res) => {
  const message = req.body.message;
  fs.appendFileSync('messages.txt', message + '\n');
  res.json({ status: 'Message stored successfully' });
});

// Get all messages
app.get('/messages', (req, res) => {
  const data = fs.existsSync('messages.txt') ? fs.readFileSync('messages.txt', 'utf8') : '';
  const messages = data.trim() ? data.trim().split('\n') : [];
  res.json(messages);
});

// Delete by index
app.post('/delete', (req, res) => {
  const index = req.body.index;
  let data = fs.existsSync('messages.txt') ? fs.readFileSync('messages.txt', 'utf8') : '';
  let messages = data.trim() ? data.trim().split('\n') : [];

  if (index >= 0 && index < messages.length) {
    messages.splice(index, 1);
    fs.writeFileSync('messages.txt', messages.join('\n') + (messages.length ? '\n' : ''));
    res.json({ status: 'Message deleted successfully' });
  } else {
    res.status(400).json({ error: 'Invalid index' });
  }
});

// Delete all
app.post('/deleteAll', (req, res) => {
  let data = fs.existsSync('messages.txt') ? fs.readFileSync('messages.txt', 'utf8') : '';
  let messages = data.trim() ? data.trim().split('\n') : [];

  if (messages.length === 0) {
    return res.json({ status: 'No messages to delete' });
  }
  fs.writeFileSync('messages.txt', '');
  res.json({ status: 'All messages deleted successfully' });
});

// Edit message by index
app.post('/edit', (req, res) => {
  const index = parseInt(req.body.index, 10);
  const newMessage = req.body.message;

  if (Number.isNaN(index) || !newMessage || newMessage.trim() === '') {
    return res.status(400).json({ error: 'Invalid index or message' });
  }

  let data = fs.existsSync('messages.txt') ? fs.readFileSync('messages.txt', 'utf8') : '';
  let messages = data.trim() ? data.trim().split('\n') : [];

  if (index < 0 || index >= messages.length) {
    return res.status(400).json({ error: 'Invalid index' });
  }

  messages[index] = newMessage;
  fs.writeFileSync('messages.txt', messages.join('\n') + (messages.length ? '\n' : ''));
  res.json({ status: 'Message updated successfully' });
});

app.listen(9595, () => console.log('Server running on http://localhost:9595'));
