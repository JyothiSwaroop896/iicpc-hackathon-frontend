import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 p-4 flex gap-6">
      <Link to="/">Home</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
}