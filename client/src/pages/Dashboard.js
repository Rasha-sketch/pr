import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { mockStudents } from '../data/mockData';
import '../styles/Dashboard.css';

function Dashboard() {
  const { studentId } = useParams();
  const { currentUser } = useContext(UserContext);
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState(mockStudents[studentId] || {});

  if (!currentUser || currentUser.id !== parseInt(studentId)) {
    return <p className="p-4">Please log in to access your dashboard.</p>;
  }

  const handleEdit = () => {
    setEditMode(!editMode);
  };

  const handleSave = () => {
    // Simulate saving (in real app, send to backend)
    setEditMode(false);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-4">
        <section className="py-10">
          <h1 className="text-3xl font-bold mb-4">Dashboard - Manage Your Account</h1>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Manage Student Account Section (Profile Editing) */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-4">Manage Profile</h2>
              {editMode ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    placeholder="Enter your name"
                  />
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    placeholder="Enter your email"
                  />
                  <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                    Save Changes
                  </button>
                </div>
              ) : (
                <div>
                  <p><strong>Name:</strong> {profile.name}</p>
                  <p><strong>Email:</strong> {profile.email}</p>
                  <button onClick={handleEdit} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Edit Profile
                  </button>
                </div>
              )}
            </div>

            {/* Additional Section: Courses and Grades (for completeness) */}
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-4">Courses & Grades</h2>
              <ul className="space-y-2">
                {profile.courses?.map((course) => (
                  <li key={course.id} className="flex justify-between">
                    <span>{course.name} ({course.credits} credits)</span>
                    <span>Grade: {course.grade}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4"><strong>GPA:</strong> {profile.gpa}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;