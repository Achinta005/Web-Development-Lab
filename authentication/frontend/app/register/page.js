'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // default role
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle server validation errors or other errors
        const message = data.message || 'Registration failed';
        setError(message);
        setLoading(false);
        return;
      }

      // Registration success
      // You can redirect the user to login page or dashboard
      router.push('/login');  // redirect to login to prompt user to login

    } catch (err) {
      setError('An unexpected error occurred');
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 400, margin: 'auto', marginTop: 60 }}>
      <h2>Register</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Username:<br />
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            minLength={3}
            placeholder="Enter username"
          />
        </label>
        <br />
        <label>
          Email:<br />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="Enter email"
          />
        </label>
        <br />
        <label>
          Password:<br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="Enter password"
            autoComplete="new-password"
          />
        </label>
        <br />
        {/* Optional: role selector */}
        {/* For normal usage, you may want to hide or restrict this */}
        {/* <label>
          Role:
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <br /> */}
        <button disabled={loading} type="submit">
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p>
        Already registered? <a href="/login">Login here</a>.
      </p>
    </main>
  );
}
