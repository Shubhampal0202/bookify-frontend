import { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { getlatestBooks } from "../api/bookApi";


function FeaturedBooks() {
  const [latestBooks, setLatestBooks] = useState([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    async function fetchLatestBooks() {
      try {
          const data = await getlatestBooks();
        setLatestBooks(data.books);
      } catch (err) {
        console.error(err);
        setError(true);
      }
    }
    fetchLatestBooks();
  }, []);
    
    
  if (error) {
    return (
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">Featured Books</h2>

          <p className="text-center text-gray-500 mt-8">
            Unable to load featured books right now.
          </p>
        </div>
      </section>
    );
  }
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">Featured Books</h2>

        <p className="text-center text-gray-500 mt-3">
          Explore our most popular books
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {latestBooks.length > 0 ? (
            latestBooks.map((book) => <BookCard key={book._id} book={book} />)
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-16">
              <div className="text-6xl mb-4">📚</div>

              <h3 className="text-2xl font-semibold text-gray-700">
                No Featured Books Available
              </h3>

              <p className="text-gray-500 mt-2 text-center max-w-md">
                Featured books will appear here once books are added to the
                library.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBooks;
