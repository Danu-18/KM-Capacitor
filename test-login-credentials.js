// Test login with provided credentials
const http = require('http');

const testLogin = (username, password) => {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      identifier: username,
      password: password
    });

    const options = {
      hostname: '192.168.18.51',
      port: 8000,
      path: '/api/v1/unauthenticated/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          data: data
        });
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.write(postData);
    req.end();
  });
};

async function testCredentials() {
  console.log('Testing login credentials...\n');
  
  try {
    console.log('Testing with username: saano, password: 12345678');
    const result = await testLogin('saano', '12345678');
    
    console.log(`Status: ${result.status}`);
    console.log('Response:', result.data);
    
    if (result.status === 200) {
      console.log('✅ Login successful!');
    } else {
      console.log('❌ Login failed');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testCredentials();
