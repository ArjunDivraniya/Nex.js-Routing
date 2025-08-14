import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="error-page-container">
      <h1>404 - Page Not Found</h1>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link href="/">
        <div className="nav-button">Go back to the homepage</div>
      </Link>
    </div>
  );
}