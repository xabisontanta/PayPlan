import { projectId, publicAnonKey } from './info';

export async function checkServerHealth(): Promise<boolean> {
  try {
    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-550ca5f0/health`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      }
    );

    if (response.ok) {
      const data = await response.json();
      console.log('✅ Server health check passed:', data);
      return true;
    } else {
      console.error('❌ Server health check failed:', response.status);
      return false;
    }
  } catch (error) {
    console.error('❌ Server health check error:', error);
    return false;
  }
}

// Run health check on import (only in development)
if (import.meta.env?.DEV) {
  checkServerHealth().then((isHealthy) => {
    if (isHealthy) {
      console.log('🚀 PayPlan backend is ready');
    } else {
      console.warn('⚠️ PayPlan backend is not responding');
    }
  });
}
