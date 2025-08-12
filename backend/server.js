// server.js

import express from 'express';
import path from 'path';
// Create an instance of express
const app = express();
const port = 5000;


// Define a simple API endpoint
app.get('/api', (req, res) => {
  res.send('Hello World');
});

// Serve static files from the React app 
const __dirname = path.resolve(); // This resolves the directory name correctly 
app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));

// Handle any requests that don't match the API routes 
app.get('*', (req, res) => { res.sendFile(path.join(__dirname, '..', 'frontend', 'build', 'index.html')); });

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
