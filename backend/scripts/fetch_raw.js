const http = require('http');

http.get('http://localhost:3000/api/tasks', (res) => {
  const chunks = [];
  res.on('data', (c) => chunks.push(Buffer.from(c)));
  res.on('end', () => {
    const buf = Buffer.concat(chunks);
    console.log('--- HEX ---');
    console.log(buf.toString('hex'));
    console.log('\n--- UTF-8 text ---');
    console.log(buf.toString('utf8'));
  });
}).on('error', (e) => console.error(e));