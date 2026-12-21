import { BrowserRouter, Routes, Route } from "react-router-dom";

import navbar from "./components/navbar";
import home from "./pages/home";
import about from "./pages/about";
import skills from "./pages/Skills";
import projects from "./pages/Projects";
import contact from "./pages/contact";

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