// Test the new IP address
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

async function testNewIP() {
  const urls = [
    'http://192.168.18.152:8000',
    'http://192.168.18.152:8000/api/v1/',
    'http://192.168.18.152:8000/api/v1/unauthenticated/login'
  ];

  console.log('Testing new IP address (192.168.18.152)...\n');

  for (const url of urls) {
    try {
      console.log(`Testing ${url}...`);
      const result = await testConnection(url);
      console.log(`✅ ${url} - Status: ${result.status}\n`);
    } catch (error) {
      console.log(`❌ ${url} - Error: ${error.message}\n`);
    }
  }
}

testNewIP();
