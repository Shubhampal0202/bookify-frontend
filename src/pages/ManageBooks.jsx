import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { deleteBook, getBooks } from "../api/adminApi";
import toast from "react-hot-toast";
import { getErrorMessage } from "../utils/errorHandler";

function ManageBooks() {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const limit = 3;

  function handleSearch() {
    if (!search) return;
    setSearchTerm(search.trim());
    setCurrentPage(1);
  }

  function handleCategory(e) {
    setCategory(e.target.value);
    setCurrentPage(1);
  }

  function handleClearFilter() {
    setSearch("");
    setSearchTerm("");
    setCategory("");
    setCurrentPage(1);
  }
  async function handleDelete(bookId) {
    if (deletingId) return;
    try {
      setDeletingId(bookId);
      const data = await deleteBook(bookId);
      toast.success(data.message);
      fetchBooks();
    } catch (err) {
      console.error(err);
      toast.error(getErrorMessage(err));
    } finally {
      setDeletingId(false);
    }
  }
  async function fetchBooks() {
    try {
      const data = await getBooks({
        currentPage,
        limit,
        search: searchTerm,
        category,
      });
      if (currentPage > data.totalPages && data.totalPages > 0) {
        setCurrentPage(data.totalPages);
        return;
      }
      setBooks(data.books);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, [currentPage, searchTerm, category]);

  return (
    <div className="min-h-screen bg-gray-100 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Manage Books</h1>

            <p className="text-gray-500 mt-2">View, edit and delete books.</p>
          </div>

          <Link
            to="/admin/books/add"
            className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            + Add Book
          </Link>
        </div>

        {/* Search & Filter */}

        <div className="mt-8 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={search}
            placeholder="Search books..."
            className="flex-1 border rounded-lg px-4 py-3 bg-white"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border rounded-lg px-4 py-3 bg-white"
            value={category}
            onChange={(e) => handleCategory(e)}
          >
            <option value="">All Categories</option>
            <option value="Programming">Programming</option>
            <option value="Fiction">Fiction</option>
            <option value="Biography">Biography</option>
            <option value="Science">Science</option>
            <option value="History">History</option>
            <option value="Self Help">Self Help</option>
            <option value="Other">Other</option>
          </select>

          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            onClick={handleSearch}
          >
            Search
          </button>

          <button
            className="border border-gray-300 bg-white px-6 py-3 rounded-lg hover:bg-gray-100"
            onClick={handleClearFilter}
          >
            Clear
          </button>
        </div>

        {/* Table */}

        {books.length > 0 ? (
          <div className="mt-8 overflow-x-auto bg-white rounded-xl shadow">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-6 py-4">Cover</th>
                  <th className="text-left px-6 py-4">Title</th>
                  <th className="text-left px-6 py-4">Author</th>
                  <th className="text-left px-6 py-4">Category</th>
                  <th className="text-left px-6 py-4">Price</th>
                  <th className="text-center px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {books.map((book) => (
                  <tr className="border-t">
                    <td className="px-6 py-4">
                      <img
                        src={book.bookCoverUrl}
                        alt=""
                        className="w-14 h-20 rounded object-cover"
                      />
                    </td>

                    <td className="px-6 py-4 font-medium">{book.title}</td>

                    <td className="px-6 py-4">{book.author}</td>

                    <td className="px-6 py-4">{book.category}</td>

                    <td className="px-6 py-4">{book.price}</td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-3">
                        <Link
                          to={`/admin/book/${book._id}`}
                          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                        >
                          Edit
                        </Link>

                        <button
                          disabled={deletingId === book._id}
                          className={`text-white px-4 py-2 rounded cursor-pointer  ${deletingId === book._id ? "bg-red-200 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"}`}
                          onClick={() => handleDelete(book._id)}
                        >
                          {deletingId === book._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-10 bg-white rounded-xl shadow p-12 text-center">
            <div className="text-6xl mb-4">📚</div>

            <h2 className="text-2xl font-bold text-gray-700">No Books Found</h2>

            <p className="text-gray-500 mt-2">
              There are no books available at the moment.
            </p>

            <Link
              to="/admin/books/add"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              + Add First Book
            </Link>
          </div>
        )}

        {/* Pagination */}

        {books.length > 0 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              disabled={currentPage === 1}
              className={`px-4 py-2 border rounded-lg bg-white ${currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"}`}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            <span className="font-medium">
              Page <strong>{currentPage}</strong> of{" "}
              <strong>{totalPages}</strong>
            </span>

            <button
              disabled={currentPage === totalPages}
              className={`px-4 py-2 border rounded-lg bg-white ${currentPage === totalPages ? "cursor-not-allowed" : "cursor-pointer"}`}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageBooks;
