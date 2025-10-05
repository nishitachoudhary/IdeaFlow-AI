import { useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const isIdeaBoard = location.pathname === "/app"; 
  return (
    <header className="flex justify-between items-center px-6 md:px-20 py-6 bg-transparent z-20 relative">
      <h1 className="text-2xl font-bold text-purple-400">IdeaFlow AI</h1>
      
      <nav className="text-gray-300">
        {isIdeaBoard ? (
          <a href="/" className="hover:text-white transition">
            ← Back to Landing
          </a>
        ) : (
          <div className="space-x-6">
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
            <a href="/app" className="hover:text-white transition">
              App
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
