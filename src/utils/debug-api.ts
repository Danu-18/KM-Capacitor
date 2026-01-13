import { getApiUrl, isNative } from './capacitor';

export const debugApiCall = async (loginData: any) => {
  const apiUrl = getApiUrl();
  const fullUrl = `${apiUrl}/api/v1/unauthenticated/login`;
  
  console.log('=== API DEBUG INFO ===');
  console.log('Platform:', isNative ? 'Native Mobile' : 'Web Browser');
  console.log('API Base URL:', apiUrl);
  console.log('Full Login URL:', fullUrl);
  console.log('Login Data:', loginData);
  console.log('Environment:', process.env.NODE_ENV);
  console.log('====================');
  
  try {
    // First test if the server is reachable
    console.log('Testing server reachability...');
    const testResponse = await fetch(`${apiUrl}/api/v1/`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });
    console.log('Server test response:', testResponse.status, testResponse.ok);
    
    // Now try the actual login
    console.log('Attempting login...');
    const loginResponse = await fetch(fullUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(loginData)
    });
    
    console.log('Login response status:', loginResponse.status);
    console.log('Login response ok:', loginResponse.ok);
    
    const responseText = await loginResponse.text();
    console.log('Login response body:', responseText);
    
    if (!loginResponse.ok) {
      throw new Error(`HTTP ${loginResponse.status}: ${responseText}`);
    }
    
    return JSON.parse(responseText);
  } catch (error) {
    console.error('API Call Failed:', error);
    throw error;
  }
};
