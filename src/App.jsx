

import { useLocation, Routes, Route } from 'react-router-dom';
import { useRef, useEffect } from 'react';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Dashboard from './Dashboard';

function App() {
  const location = useLocation();
  const homeVideoRef = useRef(null);
  const aboutVideoRef = useRef(null);

  // Show/hide videos based on route
  useEffect(() => {
    if (homeVideoRef.current) {
      homeVideoRef.current.style.display = location.pathname === '/' ? 'block' : 'none';
    }
    if (aboutVideoRef.current) {
      aboutVideoRef.current.style.display = location.pathname === '/about' ? 'block' : 'none';
    }
  }, [location]);

  return (
    <>
      {/* Always mounted videos, only one visible at a time */}
      <video
        ref={homeVideoRef}
        className="home-bg-video global-bg-video"
        autoPlay
        loop
        muted
        playsInline
        poster=""
        style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', objectFit: 'cover', zIndex: 0, display: location.pathname === '/' ? 'block' : 'none' }}
      >
        <source src="/Home_Page_Reel.mp4" type="video/mp4" />
      </video>
      <video
        ref={aboutVideoRef}
        className="about-bg-video global-bg-video"
        autoPlay
        loop
        muted
        playsInline
        poster=""
        style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', objectFit: 'cover', zIndex: 0, display: location.pathname === '/about' ? 'block' : 'none' }}
      >
        <source src="/Story_Reel.mp4" type="video/mp4" />
      </video>
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
