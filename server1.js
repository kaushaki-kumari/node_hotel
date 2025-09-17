// const fs = require("fs");
// const path = require("path");
// const os = require("os");

// // file read
// fs.readFile("test.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error("Error:", err);
//     return;
//   }
//   console.log("File content:", data);
// });

// //file write 
// fs.writeFile("test.txt", "Hello from Node.js!", (err) => {
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("File written successfully!");
//   }
// });

// console.log("File name:", path.basename(__filename));
// console.log("Dir name:", path.dirname(__filename));
// console.log("Extension:", path.extname(__filename));

// console.log("OS Type:", os.type());
// console.log("Free Memory:", os.freemem());
// console.log("Total Memory:", os.totalmem());
// console.log("Uptime:", os.uptime());


// console.log('1. Starting sync read...');
// const data = fs.readFileSync('test.txt', 'utf8');
// console.log('2. File contents:', data);
// console.log('3. Done reading file');


const express = require('express');
const app = express();
const port = 8080;

// Respond to GET request on the root route
app.get('/', (req, res) => {
  res.send('GET request to the homepage');
});

// Respond to POST request on the root route
app.post('/', (req, res) => {
  res.send('POST request to the homepage');
});

// Respond to GET request on the /about route
app.get('/about', (req, res) => {
  res.send('About page');
});

// Catch all other routes
app.use((req, res) => {
  res.status(404).send('404 - Page not found');
});

// Start the server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});