
import { Link } from "react-router-dom";


function AdminDashboard() {

  return (
    <div className="min-h-screen bg-gray-100 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>

        <p className="text-gray-500 mt-2">
          Manage books, users and monitor your library.
        </p>

        {/* Stats */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-gray-500">Total Books</h3>
            <p className="text-3xl font-bold mt-2">120</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-gray-500">Total Users</h3>
            <p className="text-3xl font-bold mt-2">48</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-gray-500">Categories</h3>
            <p className="text-3xl font-bold mt-2">7</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-gray-500">Books Sold</h3>
            <p className="text-3xl font-bold mt-2">326</p>
          </div>
        </div>

        {/* Quick Actions */}

        <div className="bg-white rounded-xl shadow mt-10 p-8">
          <h2 className="text-2xl font-semibold">Quick Actions</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            <Link
              to="/admin/manage-books"
              className="bg-blue-600 text-white rounded-lg p-5 text-center hover:bg-blue-700 transition"
            >
              Manage Books
            </Link>

            <Link
              to="/admin/books/add"
              className="bg-green-600 text-white rounded-lg p-5 text-center hover:bg-green-700 transition"
            >
              Add Book
            </Link>

            <Link
              to="/admin/manage-users"
              className="bg-purple-600 text-white rounded-lg p-5 text-center hover:bg-purple-700 transition"
            >
              Manage Users
            </Link>

            <Link
              to="/"
              className="bg-gray-700 text-white rounded-lg p-5 text-center hover:bg-gray-800 transition"
            >
              View Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
