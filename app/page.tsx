import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>
      <Link href="/dashboard" className="text-blue-300">
        Go to Dashboard
      </Link>
      <Link href="/about" className="text-blue-300 mx-2">
        Go to About page
      </Link>
    </div>
  );
}
