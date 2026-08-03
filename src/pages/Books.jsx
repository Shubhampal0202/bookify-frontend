import { useEffect, useState } from "react";
import BookCard from "../Components/BookCard";
import { getBooks } from "../api/bookApi";
import Loader from "../Components/Loader";

function Books() {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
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

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await getBooks({
          currentPage,
          limit,
          search: searchTerm,
          category,
        });
        setBooks(data.books);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, [currentPage, searchTerm, category]);

 if (loading) {
   return <Loader />;
 }

 if (error) {
   return (
     <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gray-100">
       <div className="text-6xl mb-4">⚠️</div>

       <h2 className="text-3xl font-bold text-gray-800">
         Unable to load books
       </h2>

       <p className="text-gray-500 mt-3 max-w-md">
         Something went wrong while loading the books. Please try again later.
       </p>

       <button
         onClick={() => window.location.reload()}
         className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
       >
         Retry
       </button>
     </div>
   );
 }

  return (
    <div className="pt-24 min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center">Books Collection</h1>

        <p className="text-center text-gray-500 mt-2">
          Explore thousands of books
        </p>

        {/* Search & Filter */}

        <div className="mt-10 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-3 bg-white"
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
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>

          <button
            onClick={handleClearFilter}
            className="border border-gray-300 bg-white px-6 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Clear
          </button>
        </div>

        {/* Book Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 pb-10">
          {books.length > 0 ? (
            books.map((book) => <BookCard key={book._id} book={book} />)
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20">
              <div className="text-6xl mb-4">📚</div>

              <h2 className="text-2xl font-semibold text-gray-700">
                No Books Found
              </h2>

              <p className="text-gray-500 mt-2 text-center max-w-md">
                We couldn't find any books matching your search or selected
                category. Try changing the filters and search again.
              </p>

              <button
                onClick={handleClearFilter}
                className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
        {/* Pagination */}

        {books.length > 0 && (
          <div className="flex items-center justify-center gap-4 mt-12 pb-10">
            <button
              disabled={currentPage === 1}
              className={`px-4 py-2 border rounded-lg bg-white hover:bg-gray-100 disabled:opacity-50 ${currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"}`}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            <span className="font-medium text-gray-700">
              Page <span className="font-bold">{currentPage}</span> of{" "}
              <span className="font-bold">{totalPages}</span>
            </span>

            <button
              disabled={currentPage === totalPages}
              className={`px-4 py-2 border rounded-lg bg-white hover:bg-gray-100  disabled:opacity-50 ${currentPage === totalPages ? "cursor-not-allowed" : "cursor-pointer"}`}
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

export default Books;
