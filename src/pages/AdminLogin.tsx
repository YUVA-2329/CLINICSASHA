import React, { useState } from 'react';

export default function AdminLogin() {
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Logged in');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border p-2 rounded mb-4"
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold">
          Login
        </button>
      </form>
    </div>
  );
}
