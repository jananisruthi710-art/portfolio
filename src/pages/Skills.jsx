
function Skills() {
  return (
    <section className="skills-section">

      <h2 className="section-heading">Technical Skills</h2>

      <p className="section-description">
        Technologies and tools I use to build modern applications.
      </p>

      <div className="skills-grid">

        <div className="skill-card">
          <div className="skill-icon">💻</div>
          <h3>Frontend Development</h3>
          <div className="skill-tags">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>JavaScript</span>
            <span>React.js</span>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-icon">⚙️</div>
          <h3>Backend Development</h3>
          <div className="skill-tags">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>REST APIs</span>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-icon">⌨️</div>
          <h3>Programming Languages</h3>
          <div className="skill-tags">
            <span>Python</span>
            <span>Java</span>
            <span>SQL</span>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-icon">🤖</div>
          <h3>AI & Machine Learning</h3>
          <div className="skill-tags">
            <span>Machine Learning</span>
            <span>Open Source AI</span>
            <span>Ollama</span>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-icon">🎨</div>
          <h3>UI/UX Design</h3>
          <div className="skill-tags">
            <span>Figma</span>
            <span>UI Design</span>
            <span>Wireframing</span>
            <span>Prototyping</span>
          </div>
        </div>

        <div className="skill-card">
          <div className="skill-icon">🛠️</div>
          <h3>Development Tools</h3>
          <div className="skill-tags">
            <span>VS Code</span>
            <span>Git</span>
            <span>GitHub</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
