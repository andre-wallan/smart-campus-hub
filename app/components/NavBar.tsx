import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-blue-700 text-white p-4 flex gap-6">
      <Link href="/">Home</Link>
      <Link href="/students">Students</Link>
      <Link href="/faculties">Faculties</Link>
      <Link href="/events">Events</Link>
      <Link href="/messages">Messages</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}