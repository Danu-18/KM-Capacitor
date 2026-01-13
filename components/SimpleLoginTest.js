import React, { useState } from 'react';
import { capacitorFetch } from '../src/utils/capacitor-fetch';
import { getApiUrl } from '../src/utils/capacitor';

const SimpleLoginTest = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testDirectLogin = async () => {
    setLoading(true);
    setResult('Testing...');
    
    try {
      const apiUrl = getApiUrl();
      const loginUrl = `${apiUrl}/api/v1/unauthenticated/login`;
      
      console.log('=== DIRECT LOGIN TEST ===');
      console.log('URL:', loginUrl);
      
      const response = await capacitorFetch(loginUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          identifier: 'saano',
          password: '12345678'
        })
      });
      
      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);
      
      if (response.ok && data.error === false) {
        setResult(`✅ SUCCESS: ${data.message}\nToken: ${data.data.access_token.substring(0, 50)}...`);
      } else {
        setResult(`❌ FAILED: ${data.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Direct login error:', error);
      setResult(`❌ ERROR: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      top: 20, 
      right: 20, 
      background: 'white', 
      padding: 15, 
      borderRadius: 8,
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      zIndex: 9999,
      maxWidth: 350,
      fontSize: 12
    }}>
      <h4>Direct Login Test</h4>
      <p>Testing credentials: saano / 12345678</p>
      
      <button 
        onClick={testDirectLogin} 
        disabled={loading}
        style={{
          background: loading ? '#ccc' : '#28a745',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: 4,
          cursor: loading ? 'not-allowed' : 'pointer',
          marginBottom: 10
        }}
      >
        {loading ? 'Testing...' : 'Test Direct Login'}
      </button>
      
      {result && (
        <div style={{ 
          background: '#f5f5f5', 
          padding: 8, 
          borderRadius: 4,
          whiteSpace: 'pre-wrap',
          maxHeight: 200,
          overflow: 'auto'
        }}>
          {result}
        </div>
      )}
    </div>
  );
};

export default SimpleLoginTest;
