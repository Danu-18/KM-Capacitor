import { Capacitor } from '@capacitor/core';

// Get the correct API URL based on platform
export const getApiUrl = () => {
  const isNative = Capacitor.isNativePlatform();
  
  // For native mobile, try different configurations
  if (isNative) {
    // Option 1: Use your local IP (current)
    const localIp = 'http://192.168.18.51:8000';
    
    // Option 2: Try with ngrok if you have it running
    // const ngrokUrl = 'https://your-ngrok-url.ngrok.io';
    
    // Option 3: Try with your computer's hostname
    // const hostnameUrl = 'http://YOUR_PC_NAME:8000';
    
    return localIp;
  }
  
  // For web browser
  if (process.env.NODE_ENV === 'development') {
    return process.env.NEXT_PUBLIC_API_URL_LOCAL || 'http://192.168.18.51:8000';
  }
  
  return process.env.NEXT_PUBLIC_API_URL || 'http://192.168.18.51:8000';
};

// Alternative URLs to try if main one fails
export const getAlternativeApiUrls = () => {
  return [
    'http://192.168.18.51:8000',  // Your current IP
    'http://localhost:8000',      // Localhost (might work with port forwarding)
    'http://127.0.0.1:8000',      // Loopback
  ];
};
