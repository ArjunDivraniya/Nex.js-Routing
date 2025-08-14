export default function SkillsPage() {
    return (
      <div className="page-container">
        <h1 className="page-title">My Skills</h1>
        <div className="section-content">
          <p className="section-description">
            Here's a breakdown of my technical and professional skills that drive my development work.
          </p>
  
          <section className="skills-section">
            <h2 className="section-subtitle">Programming Languages</h2>
            <ul className="skills-list">
              <li>JavaScript (ES6+)</li>
              <li>TypeScript</li>
              <li>Python</li>
              <li>[Other Language, e.g., Go, Java]</li>
            </ul>
          </section>
  
          <section className="skills-section">
            <h2 className="section-subtitle">Frontend Development</h2>
            <ul className="skills-list">
              <li>React.js</li>
              <li>Next.js (App Router, Pages Router)</li>
              <li>HTML5, CSS3</li>
              <li>Tailwind CSS</li>
              <li>Responsive Design</li>
            </ul>
          </section>
  
          <section className="skills-section">
            <h2 className="section-subtitle">Backend Development</h2>
            <ul className="skills-list">
              <li>Node.js, Express.js</li>
              <li>RESTful APIs</li>
              <li>MongoDB, PostgreSQL, MySQL</li>
              <li>Firebase, Firestore</li>
             
            </ul>
          </section>
  
          <section className="skills-section">
            <h2 className="section-subtitle">Tools & Platforms</h2>
            <ul className="skills-list">
              <li>Git, GitHub</li>
              <li>VS Code</li>
              <li>Vercel, Netlify</li>
              <li>Docker (Basic)</li>
              <li>[Other Tools/Platforms]</li>
            </ul>
          </section>
  
          <section className="skills-section">
            <h2 className="section-subtitle">Other Skills</h2>
            <ul className="skills-list">
              <li>Problem Solving</li>
              <li>Team Collaboration</li>
              <li>Agile Methodologies</li>
              <li>Communication</li>
              <li>[Other Soft Skills]</li>
            </ul>
          </section>
        </div>
      </div>
    );
  }