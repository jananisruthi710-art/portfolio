
function About() {
  return (
    <section className="about-section">

      <h2 className="section-heading">About Me</h2>

      <div className="about-container">

        <div className="about-image">
          <img src="/janani.jpg.jpeg" alt="Janani Profile" />
        </div>

        <div className="about-content">

          <span className="education-label">
            GET TO KNOW ME
          </span>

          <h3>Professional Introduction</h3>

          <p>
            I am a final-year B.Tech student in Artificial
            Intelligence and Data Science at Mohamed Sathak
            Engineering College, Kilakarai.
          </p>

          <p>
            My technical interests include Frontend Development,
            UI/UX Design, Artificial Intelligence and Machine
            Learning. I have experience working with HTML, CSS,
            JavaScript, React.js, Node.js, Python and Figma.
          </p>

          <p>
            I have worked on academic and personal projects
            that involve web development and AI-based solutions.
            I am continuously developing my technical knowledge
            through practical learning and project development.
          </p>

          {/* EDUCATION */}
          <div className="education-card">

            <div className="education-header">
              <span className="education-label">
                ACADEMIC BACKGROUND
              </span>

              <h3>Education</h3>
            </div>

            <div className="education-main">

              <h4>
                B.Tech – Artificial Intelligence & Data Science
              </h4>

              <p>
                Mohamed Sathak Engineering College, Kilakarai
              </p>

              <span className="education-duration">
                2023 – 2027
              </span>

            </div>

            <div className="education-divider"></div>

            <div className="education-scores">

              <div className="score-item">
                <span className="score-label">
                  ANNA UNIVERSITY
                </span>

                <h3>7.77</h3>

                <p>CGPA · 2023–2024</p>
              </div>

              <div className="score-item">
                <span className="score-label">
                  AUTONOMOUS
                </span>

                <h3>8.06</h3>

                <p>CGPA · Up to 6th Semester</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
