import { getApiUrl, isNative } from './capacitor';

export const testApiConnection = async () => {
  const apiUrl = getApiUrl();
  console.log('API Test - Platform:', isNative ? 'Native' : 'Web');
  console.log('API Test - URL:', apiUrl);
  console.log('API Test - Full login URL:', `${apiUrl}/api/v1/unauthenticated/login`);
  
  try {
    const response = await fetch(`${apiUrl}/api/v1/unauthenticated/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier: 'test',
        password: 'test'
      })
    });
    
    console.log('API Test - Response status:', response.status);
    console.log('API Test - Response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('API Test - Error response:', errorText);
    }
    
    return response;
  } catch (error) {
    console.error('API Test - Network error:', error);
    throw error;
  }
};
