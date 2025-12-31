import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Header from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Feature';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CourseRegister from './pages/CourseRegister'; // استيراد الصفحة الجديدة
import MyCourses from './pages/MyCourses';

function App() {
  return (
    <UserProvider>
      
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/mycourses" element={<MyCourses />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard/:studentId" element={<Dashboard />} />
          <Route path="/course-register" element={<CourseRegister />} /> {/* إضافة هنا */}
        </Routes>
        <Footer />
      
    </UserProvider>
  );
}

export default App;