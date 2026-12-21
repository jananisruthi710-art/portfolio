
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-small">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Janani</span>
        </h1>

        <h2>AI & Data Science Student</h2>

        <p>
          Frontend Developer and AI Enthusiast with an interest
          in creating modern, responsive and user-friendly
          web applications.
        </p>

        <div className="hero-buttons">

          <Link to="/projects" className="btn primary-btn">
            Explore My Work
          </Link>

          <Link to="/contact" className="btn secondary-btn">
            Contact Me
          </Link>

        </div>

      </div>

      <div className="hero-image">
        <img src="/janani.jpg.jpeg" alt="Janani" />
      </div>

    </section>
  );
}

export default Home;
