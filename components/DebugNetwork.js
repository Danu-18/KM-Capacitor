import React, { useState } from 'react';
import { testNetworkConnectivity } from '../src/utils/network-test';
import { getApiUrl, isNative } from '../src/utils/capacitor';

const DebugNetwork = () => {
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runTest = async () => {
    setLoading(true);
    try {
      const result = await testNetworkConnectivity();
      setTestResult(result);
    } catch (error) {
      setTestResult(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: 20, 
      right: 20, 
      background: 'white', 
      padding: 15, 
      borderRadius: 8,
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      zIndex: 9999,
      maxWidth: 300
    }}>
      <h4>Network Debug</h4>
      <p><strong>Platform:</strong> {isNative ? 'Native Mobile' : 'Web Browser'}</p>
      <p><strong>API URL:</strong> {getApiUrl()}</p>
      
      <button 
        onClick={runTest} 
        disabled={loading}
        style={{
          background: loading ? '#ccc' : '#007bff',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: 4,
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Testing...' : 'Test Network'}
      </button>
      
      {testResult !== null && (
        <div style={{ marginTop: 10, fontSize: 12 }}>
          <strong>Result:</strong>
          <pre style={{ 
            background: '#f5f5f5', 
            padding: 8, 
            borderRadius: 4,
            overflow: 'auto',
            maxHeight: 200
          }}>
            {typeof testResult === 'boolean' 
              ? testResult ? '✅ Network OK' : '❌ Network Failed'
              : testResult
            }
          </pre>
        </div>
      )}
    </div>
  );
};

export default DebugNetwork;
