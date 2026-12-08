import express from 'express';
import {myLogger} from './logger.js';

const app = express();

app.use(myLogger);
app.use(express.json());


// Query parameters (use for passing addintion settings, filters, etc.)
app.get('/greet', (req, res) => {
  console.log(req.query.word);
  const incomingWord = req.query.word;

  if (incomingWord.trim().length > 0) {
    res.send(`${incomingWord} world!`);
  } else {
    res.send('GET: Hello World!');
  }
});

// Request parameters (use for passing resource ids or similar)
app.get('/greet/:word/', (req, res) => {
  console.log(req.params.word, req.params.something);
  const incomingWord = req.params.word;

  if (incomingWord.trim().length > 0) {
    res.send(`${incomingWord} world!`);
  } else {
    res.send('GET: Hello World!');
  }
});

app.post('/', (req, res) => {
  const body = req.body;
  console.log(`[${new Date().toISOString()}] Request body: ${body}`)

  const incomingWord = body?.word;
  // Important! Validation is missing from this exaple but is requred in real world applications!

  res.status(201).json({
    status: 'Success',
    greeting: `${incomingWord ?? 'Hello'} world`
  })
});

app.listen(8000);