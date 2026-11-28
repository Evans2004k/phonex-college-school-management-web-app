import Header from './assets/components/Header';
import Navbar from './assets/components/Navbar';
import Footer from './assets/components/Footer';

import Home from './assets/components/pages/Home';
import About from './assets/components/pages/About';
import Contact from './assets/components/pages/Contact';
import Courses from './assets/components/pages/Courses';
import Student from './assets/components/pages/Student';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

function App() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('phonex-theme') === 'dark');

  function toggleTheme() {
    const nextTheme = !isDark;
    localStorage.setItem('phonex-theme', nextTheme ? 'dark' : 'light');
    setIsDark(nextTheme);
  }

  return (
    <BrowserRouter>
      <div className={`app-shell${isDark ? ' dark-theme' : ''}`}>
        <Header isDark={isDark} onToggleTheme={toggleTheme} />
        <Navbar />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/student" element={<Student />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
export default App;