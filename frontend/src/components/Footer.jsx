import { useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <footer
      id="contact"
      className="text-center py-16 bg-gray-900 border-t border-white/10 relative z-20"
    >
      <h3 className="text-3xl font-bold mb-6">Ready to share your first idea?</h3>

      {isLandingPage && (
        <a
          href="/app"
          className="px-8 py-4 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 hover:shadow-lg transition duration-300"
        >
          Go to Idea Board
        </a>
      )}

      <p className="mt-8 text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} IdeaFlow AI. All rights reserved.
      </p>
    </footer>
  );
}
