import React from 'react';
import '../styles/Feature.css';


function Features() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-4">
        <section className="py-20">
          <h1 className="text-3xl font-bold mb-4">Features</h1>
          <p className="text-lg mb-8">
            Discover the key features that make Student Portal your go-to tool for academic management.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Profile Management</h2>
              <p>Edit your personal details, update your email, and keep your profile current.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Course Tracking</h2>
              <p>View enrolled courses, credits, and instructors at a glance.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Grade Viewing</h2>
              <p>Check your grades for each course and track your overall GPA.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Responsive Design</h2>
              <p>Access the portal seamlessly on desktop, tablet, or mobile devices.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Secure Login</h2>
              <p>Simulated authentication to protect your academic data.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Easy Navigation</h2>
              <p>Intuitive menus and links for quick access to all sections.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Features;