import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CaseStudies from './components/CaseStudies';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

// ScrollToTop component to handle route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Main App Layout
function AppLayout() {
  const location = useLocation();
  
  // Determine which sections to show based on route
  const isHome = location.pathname === '/';
  const isAboutPage = location.pathname === '/about';
  const isProjectsPage = location.pathname === '/projects';
  const isContactPage = location.pathname === '/contact';

  return (
    <div className="app">
      <Navbar />
      
      {/* Home Page - Show all sections */}
      {isHome && (
        <>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <CaseStudies />
          <Certifications />
          <Contact />
        </>
      )}

      {/* About Page - Show About and Skills */}
      {isAboutPage && (
        <>
          <div className="page-spacer" />
          <About />
          <Skills />
          <Certifications />
        </>
      )}

      {/* Projects Page - Show Projects and Case Studies */}
      {isProjectsPage && (
        <>
          <div className="page-spacer" />
          <Projects />
          <CaseStudies />
        </>
      )}

      {/* Contact Page - Show Contact only */}
      {isContactPage && (
        <>
          <div className="page-spacer" />
          <Contact />
        </>
      )}

      <Footer />
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </Router>
  );
}

export default App;
