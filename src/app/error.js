'use client'; // This component must be a Client Component

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <div className="error-page-container">
          <h1>Something went wrong!</h1>
          <p>We're sorry for the inconvenience. Please try again.</p>
          <button onClick={() => reset()} className="nav-button error-button">
            Try again
          </button>
          {/* Use a regular <a> tag for a full page reload */}
          <a href="/" className="nav-button">
            Go back to the homepage
          </a>
        </div>
      </body>
    </html>
  );
}