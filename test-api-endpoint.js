// Test specific API endpoints
const http = require('http');

const testApiEndpoint = (url, method = 'GET', body = null) => {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Test-Client'
      }
    };

    if (body) {
      options.headers['Content-Length'] = Buffer.byteLength(body);
    }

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

    if (body) {
      req.write(body);
    }
    req.end();
  });
};

async function testApiEndpoints() {
  const baseUrl = 'http://192.168.18.51:8000';
  
  console.log('Testing API endpoints...\n');

  // Test 1: Base API route
  try {
    console.log('Testing /api/v1/...');
    const result = await testApiEndpoint(`${baseUrl}/api/v1/`);
    console.log(`✅ /api/v1/ - Status: ${result.status}`);
  } catch (error) {
    console.log(`❌ /api/v1/ - Error: ${error.message}`);
  }

  // Test 2: Login endpoint (should fail with validation error but not connection error)
  try {
    console.log('\nTesting /api/v1/unauthenticated/login...');
    const loginData = { identifier: 'test', password: 'test' };
    const result = await testApiEndpoint(`${baseUrl}/api/v1/unauthenticated/login`, 'POST', JSON.stringify(loginData));
    console.log(`✅ /api/v1/unauthenticated/login - Status: ${result.status}`);
    console.log(`   Response: ${result.data.substring(0, 200)}...`);
  } catch (error) {
    console.log(`❌ /api/v1/unauthenticated/login - Error: ${error.message}`);
  }
}

testApiEndpoints();
