export default function ContactPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Contact Me</h1>
      <div className="section-content">
        <p className="section-description">
          I'd love to connect! Feel free to reach out via any of the platforms below:
        </p>
        <ul className="contact-list">
          <li>
            <strong>Email:</strong> <a href="mailto:[Your Email]">arjundivraniya8@gmail.com</a>
          </li>
          <li>
            <strong>Phone:</strong> +91 0000000000
          </li>
          <li>
            <strong>GitHub:</strong> <a href="https://github.com/ArjunDivraniya" target="_blank" rel="noopener noreferrer">Arjun Divraniya</a>
          </li>
          <li>
            <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/arjun-divraniya-/" target="_blank" rel="noopener noreferrer">Arjun Divraniya</a>
          </li>
        </ul>
        <p className="section-description">
          Looking forward to hearing from you!
        </p>
      </div>
    </div>
  );
}