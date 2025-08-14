import Navbar from '../components/navbar';
import './globals.css';

export const metadata = {
  title: 'Next.js Routing Demo',
  description: 'A project demonstrating Next.js App Router features.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}