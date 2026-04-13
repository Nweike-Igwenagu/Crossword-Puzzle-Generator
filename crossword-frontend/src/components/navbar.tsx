import { Link } from 'react-router-dom';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <nav className="flex h-16 items-center justify-between">
      <Link to="/" className="inline-flex items-center">
        <h1 className="text-xl font-bold tracking-tight">G9 Crossword</h1>
      </Link>

      <div className="hidden items-center gap-6 md:flex">
        <Link to="/" className="font-medium hover:opacity-80">
          Home
        </Link>
        <Link to="/create" className="font-medium hover:opacity-80">
          Create
        </Link>
        <Link to="/play" className="font-medium hover:opacity-80">
          Play
        </Link>
      </div>

      <Button className="bg-black text-white hover:bg-black/90">
        Generate
      </Button>
    </nav>
  );
}
