export default function AboutPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">About Me</h1>
      <div className="about-section">
        <p className="introduction">
          Hello, my name is Arjun Divraniya. I am from Junagadh, Gujarat, and currently living with my family. My father Hajabhai is a farmer, and my mother Deviben is a full-time homemaker. I also have one younger sister, who is currently studying.
        </p>

        <section className="about-card education">
          <h2 className="card-title">Education</h2>
          <p><strong>12th Grade:</strong> Alpha Vidhya Sankul, Junagadh (75%)</p>
          <p><strong>Bachelor’s in Computer Science:</strong> Rai University, Ahmedabad (9.74 CGPA)</p>
        </section>

        <section className="about-card technical-skills">
          <h2 className="card-title">Technical Skills & Passion</h2>
          <p>
            I am passionate about Full Stack Development and UI/UX Designing. I have good knowledge of HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB. I also use tools like Figma for design and Photoshop for documentation and creative work.
          </p>
        </section>

        <section className="about-card projects">
          <h2 className="card-title">Projects</h2>
          <ul className="project-list">
            <li>A Photography Booking Platform with a real-time chat system.</li>
            <li>Website clones of platforms like YouTube, Spotify, and Redbus.</li>
            <li>A responsive Portfolio Website with a timeline and scroll animations.</li>
            <li>An Instagram page for promoting college events and student work.</li>
          </ul>
        </section>

        <section className="about-card other-interests">
          <h2 className="card-title">Other Interests</h2>
          <p>
            Besides my technical work, I am also a wildlife photographer, an adventure lover, and a video editor with 4+ years of editing experience. I regularly post my nature photos and videos on Unsplash and social media.
          </p>
        </section>

        <section className="about-card hobbies">
          <h2 className="card-title">Hobbies & Soft Skills</h2>
          <p>
            My hobbies include traveling, capturing wildlife, editing videos, and learning new tools and technologies.
          </p>
          <p><strong>Soft Skills:</strong> Creative thinking, problem-solving, teamwork, communication, adaptability, and time management.</p>
        </section>

        <p className="closing-statement">
          I am always ready to learn new skills, work on real-time projects, and grow in the field of software development. My aim is to become a skilled Full Stack Developer and contribute to the tech industry with passion and creativity.
        </p>
      </div>
    </div>
  );
}