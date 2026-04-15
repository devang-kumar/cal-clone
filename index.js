const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
// BUG: Body parser is NOT initialized for JSON (but routes might expect it)
// This will cause req.body to be undefined in POST requests (even if we don't use it yet, it's a bug)
// app.use(bodyParser.json()); 

app.use('/api', routes);

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to the bugged Mockup API! Visit /api/users to start.');
});

// BUG: No error handler for 404 (will show generic express error page)
// app.use((req, res) => res.status(404).send('Not found'));

app.listen(PORT, () => {
  // BUG: Typo in the message
  console.log(`Server is runing on port ${PORT}`);
});
