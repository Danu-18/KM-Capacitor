import { Capacitor } from '@capacitor/core';

// Capacitor-compatible fetch wrapper
export const capacitorFetch = async (url: string, options?: RequestInit) => {
  const isNative = Capacitor.isNativePlatform();
  
  console.log(`=== CAPACITOR FETCH ===`);
  console.log(`Platform: ${isNative ? 'Native Mobile' : 'Web Browser'}`);
  console.log(`URL: ${url}`);
  console.log(`Options:`, options);
  
  // For native mobile, ensure we don't use CORS mode
  if (isNative && options) {
    delete options.mode; // Remove CORS mode for native
  }
  
  try {
    const response = await fetch(url, options);
    console.log(`✅ Fetch successful: ${response.status}`);
    return response;
  } catch (error) {
    console.error(`❌ Fetch failed:`, error);
    console.error(`Error type:`, error?.constructor?.name || 'Unknown');
    console.error(`Error message:`, (error as Error)?.message || String(error));
    
    // Additional debugging for network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error(`🔍 This looks like a network connectivity issue`);
      console.error(`🔍 Check if mobile device can reach the server`);
    }
    
    throw error;
  }
};
