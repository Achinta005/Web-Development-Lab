'use client'
import { useEffect } from 'react';

export default function SomeComponent() {
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      console.log('Token is present:', token);
    } else {
      console.log('No token found');
    }
  }, []);

  return <div>Check console for token status</div>;
}
