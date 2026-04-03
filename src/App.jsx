import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Home from './pages/Home';
import Contact from './pages/Contact';
import { useMouseSpotlight } from './hooks/useMouseSpotlight';
import './styles/global.css';

function App() {
  const { x, y } = useMouseSpotlight();

  return (
    <BrowserRouter>
      {/* Spotlight overlay — sigue al cursor igual que brittanychiang.com */}
      <div
        className="pointer-events-none fixed inset-0 z-50 transition-all duration-150"
        style={{
          background: `radial-gradient(700px at ${x}px ${y}px, rgba(99, 102, 241, 0.10), transparent 80%)`,
        }}
      />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;