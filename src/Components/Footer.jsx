import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-blue-400">📚 Bookify</h2>

        <p className="mt-3 text-gray-300">
          Discover, Read and Learn with thousands of books.
        </p>

        <div className="border-t border-gray-700 mt-8 pt-6 flex justify-between items-center">
          <p className="text-gray-400">© 2026 Bookify. All rights reserved.</p>

          <div className="flex gap-6">
            <Link to="/" className="hover:text-blue-400">
              Home
            </Link>

            <Link to="/books" className="hover:text-blue-400">
              Books
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
