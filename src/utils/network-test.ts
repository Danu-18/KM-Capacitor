import { getApiUrl, isNative } from './capacitor';
import { capacitorFetch } from './capacitor-fetch';

export const testNetworkConnectivity = async () => {
  const apiUrl = getApiUrl();
  
  console.log('=== NETWORK CONNECTIVITY TEST ===');
  console.log('Platform:', isNative ? 'Native Mobile' : 'Web Browser');
  console.log('API URL:', apiUrl);
  
  // Test 1: Basic connectivity test
  try {
    console.log('Test 1: Basic connectivity...');
    const response = await capacitorFetch(`${apiUrl}/`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      }
    });
    console.log('✅ Basic connectivity OK:', response.status);
  } catch (error) {
    console.error('❌ Basic connectivity FAILED:', error);
    return false;
  }
  
  // Test 2: API endpoint test
  try {
    console.log('Test 2: API endpoint test...');
    const response = await capacitorFetch(`${apiUrl}/api/v1/`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      }
    });
    console.log('✅ API endpoint OK:', response.status);
  } catch (error) {
    console.error('❌ API endpoint FAILED:', error);
    return false;
  }
  
  // Test 3: Login endpoint test (should fail with 422/400 but not network error)
  try {
    console.log('Test 3: Login endpoint test...');
    const response = await capacitorFetch(`${apiUrl}/api/v1/unauthenticated/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({})
    });
    console.log('✅ Login endpoint reachable:', response.status);
    return true;
  } catch (error) {
    console.error('❌ Login endpoint FAILED:', error);
    return false;
  }
};
