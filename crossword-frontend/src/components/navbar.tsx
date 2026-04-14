import { Link } from 'react-router-dom';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <nav className="flex h-16 items-center justify-between">
      <Link to="/" className="inline-flex items-center">
        <img src="images/logo.png" alt="" />
      </Link>

      <div className="hidden items-center gap-6 md:flex">
        <Link to="/" className="font-medium hover:opacity-80">
          Home
        </Link>
        <Link to="/" className="font-medium hover:opacity-80">
          About
        </Link>
        <Link to="/team" className="font-medium hover:opacity-80">
          Team
        </Link>
      </div>

      <Link to="/generate">
        <Button className="bg-[#B85561] text-[#FFFFFF] hover:bg-black/90">
          Generate
        </Button>
      </Link>
    </nav>
  );
}
