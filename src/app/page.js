import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="page-container">
      <h1>Welcome to the Homepage!</h1>
      <p>This is the main page of our Next.js application.</p>
      
      <p>Here are some of the other pages:</p>
      <div className="button-group">
        <Link href="/about">
          <div className="nav-button">Go to About</div>
        </Link>
        <Link href="/contact">
          <div className="nav-button">Go to Contact</div>
        </Link>
      </div>
    </div>
  );
}