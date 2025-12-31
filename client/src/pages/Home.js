import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import'../styles/Home.css';

function Home() {
  const { login } = useContext(UserContext);
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (userId) {
      login(userId);
      navigate(`/dashboard/${userId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-4">
        <section className="text-center py-20">
          <h1 className="text-4xl font-bold mb-4">Welcome to Student Portal</h1>
          <p className="text-lg mb-8">Manage your profiles, courses, and grades effortlessly.</p>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter Student ID (1 or 2)"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="p-2 border rounded mr-2"
            />
            <button onClick={handleLogin} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Login
            </button>
          </div>
          <p className="text-sm">Demo IDs: 1 (John Doe) or 2 (Jane Smith). <a href="/register" className="text-blue-600">Register here</a> if new.</p>
        </section>
      </div>
    </div>
  );
}

export default Home;
