import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 max-w-lg w-full text-center">
        <div className="text-8xl mb-4">📖</div>

        <h1 className="text-6xl font-extrabold text-blue-600">404</h1>

        <h2 className="mt-4 text-3xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-500 leading-7">
          The page you're looking for doesn't exist or may have been moved.
          Please check the URL or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            🏠 Go Home
          </Link>

          <Link
            to="/books"
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            📚 Browse Books
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PageNotFound;
