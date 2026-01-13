import { Capacitor } from '@capacitor/core';

export const isNative = Capacitor.isNativePlatform();
export const isIOS = Capacitor.getPlatform() === 'ios';
export const isAndroid = Capacitor.getPlatform() === 'android';
export const isWeb = Capacitor.getPlatform() === 'web';

export const getApiUrl = () => {
  // For native mobile, ensure we're using HTTP (not HTTPS) for local development
  if (isNative) {
    return 'http://192.168.18.51:8000';
  }
  
  // For web, use environment variables
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://192.168.18.51:8000';
  
  if (process.env.NODE_ENV === 'development') {
    return process.env.NEXT_PUBLIC_API_URL_LOCAL || baseUrl;
  }
  
  return baseUrl;
};

export const getPlatform = () => {
  return Capacitor.getPlatform();
};
