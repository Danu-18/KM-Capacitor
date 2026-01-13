// Test script to verify Laravel server accessibility
const http = require('http');

const testConnection = (url) => {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Test-Client'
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
          data: data.substring(0, 200) // First 200 chars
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

    req.end();
  });
};

async function testAllConnections() {
  const urls = [
    'http://localhost:8000',
    'http://127.0.0.1:8000',
    'http://192.168.18.51:8000'
  ];

  console.log('Testing Laravel server connections...\n');

  for (const url of urls) {
    try {
      console.log(`Testing ${url}...`);
      const result = await testConnection(url);
      console.log(`✅ ${url} - Status: ${result.status}`);
      console.log(`   Headers: ${JSON.stringify(result.headers, null, 2).substring(0, 200)}...\n`);
    } catch (error) {
      console.log(`❌ ${url} - Error: ${error.message}\n`);
    }
  }
}

testAllConnections();
