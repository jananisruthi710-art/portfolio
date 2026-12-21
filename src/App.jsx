import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/contact";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="portfolio">
        <Navbar />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 Janani. All Rights Reserved.</p>
          <p>Designed & Developed by Janani</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;