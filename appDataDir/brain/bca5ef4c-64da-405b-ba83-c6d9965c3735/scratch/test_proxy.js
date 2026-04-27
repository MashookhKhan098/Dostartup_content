const http = require('http');

http.get('http://localhost:3000/api/blogs/69ebcee6fff9be0a94040e00', (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  let length = 0;
  res.on('data', (chunk) => {
    length += chunk.length;
  });
  res.on('end', () => {
    console.log(`Total length downloaded: ${length} bytes`);
  });
}).on('error', (e) => {
  console.error(`Got error: ${e.message}`);
});
