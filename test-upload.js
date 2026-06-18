const fs = require('fs');
const FormData = require('form-data');
const fetch = require('node-fetch');

async function testUpload() {
  const form = new FormData();
  form.append('content', 'Teste de upload de imagem');
  form.append('file', fs.createReadStream('public/1711492066607.jpg'));

  try {
    const response = await fetch('http://localhost:3001/api/posts', {
      method: 'POST',
      body: form,
      headers: {
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjMsImlhdCI6MTc2NjMwNDY0N30.eyJ1c2VySWQiOjMsImlhdCI6MTc2NjMwNDY0N30.test',
        ...form.getHeaders()
      }
    });
    
    const result = await response.json();
    console.log('Response:', result);
  } catch (error) {
    console.error('Error:', error);
  }
}

testUpload();
