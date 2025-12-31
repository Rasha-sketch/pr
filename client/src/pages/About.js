import React from 'react';
import '../styles/About.css';
function About() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-4">
        <section className="py-20">
          <h1 className="text-3xl font-bold mb-4">About Us</h1>
          <p className="text-lg mb-4">
            The Student Portal is designed to help students manage their academic data, including profiles, courses, and grades.
            It provides a centralized platform for tracking progress and staying organized.
          </p>
          <p className="text-lg">
            Our mission is to simplify student life by offering easy access to essential information, fostering better academic outcomes.
            Whether you're checking your GPA or updating your profile, we've got you covered.
          </p>
        </section>
      </div>
    </div>
  );
}
export default About;
