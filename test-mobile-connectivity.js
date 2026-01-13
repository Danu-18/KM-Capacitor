// Test if mobile can reach the Laravel server
const http = require('http');

const testMobileConnectivity = () => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '192.168.18.51',
      port: 8000,
      path: '/api/v1/unauthenticated/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    };

    const postData = JSON.stringify({
      identifier: 'saano',
      password: '12345678'
    });

    options.headers['Content-Length'] = Buffer.byteLength(postData);

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          data: data
        });
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.write(postData);
    req.end();
  });
};

async function testConnectivity() {
  console.log('Testing mobile connectivity to Laravel server...\n');
  
  try {
    const result = await testMobileConnectivity();
    console.log(`✅ Server accessible from this computer`);
    console.log(`Status: ${result.status}`);
    
    if (result.status === 200) {
      console.log('✅ Login API works from this computer');
    }
  } catch (error) {
    console.error('❌ Cannot reach Laravel server:', error.message);
    console.log('\nPossible solutions:');
    console.log('1. Make sure Laravel server is running with: php artisan serve --host=0.0.0.0 --port=8000');
    console.log('2. Check if firewall is blocking port 8000');
    console.log('3. Ensure mobile device is on the same WiFi network');
  }
}

testConnectivity();
