// Teste simples de upload sem autenticação
const fs = require('fs');
const FormData = require('form-data');
const fetch = require('node-fetch');

async function testUpload() {
  // Primeiro, criar um post sem arquivo para ver se funciona
  try {
    const response = await fetch('http://localhost:3001/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer fake-token'
      },
      body: JSON.stringify({
        content: 'Teste sem imagem'
      })
    });
    
    const result = await response.json();
    console.log('Response sem imagem:', result);
  } catch (error) {
    console.error('Error:', error);
  }
}

testUpload();
