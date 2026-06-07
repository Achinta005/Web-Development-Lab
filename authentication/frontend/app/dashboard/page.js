'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, removeToken } from '@/utils/auth';

export default function DashboardPage() {
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.replace('/login');
      return;
    }

    fetch('http://localhost:3000/api/auth/admin/users', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          removeToken();
          router.replace('/login');
          return;
        }
        const data = await res.json();
        if (data.success) {
          setMessage(`Fetched ${data.data.users.length} users`);
        } else {
          setMessage('Failed to load users');
        }
      })
      .catch(() => {
        removeToken();
        router.replace('/login');
      });
  }, [router]);

  function handleLogout() {
    removeToken();
    router.push('/login');
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>{message}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
