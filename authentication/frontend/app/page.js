// app/page.js
import Link from 'next/link';
export default function Home() {
  return (
    <main style={{textAlign:'center',marginTop:80}}>
      <h2>Welcome!</h2>
      <Link href="/login">Login</Link>
      <br />
      <Link href="/dashboard">Dashboard (protected)</Link>
      <Link href="/register">Register</Link>
    </main>
  );
}
