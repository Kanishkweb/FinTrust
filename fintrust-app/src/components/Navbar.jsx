import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-gray-200 shadow flex gap-4">
      <Link to="/">Onboarding</Link>
      <Link to="/kyc">KYC</Link>
      <Link to="/fraud">Fraud Check</Link>
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
}
