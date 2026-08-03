import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookDetails } from "../api/bookApi";
import Loader from "../Components/Loader";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookDetails() {
      try {
        const data = await getBookDetails(id);
        setBook(data.book);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBookDetails();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="text-6xl mb-4">📚</div>

        <h2 className="text-3xl font-bold text-gray-800">
          Unable to load book details
        </h2>

        <p className="text-gray-500 mt-3 max-w-md">
          The book may not exist or something went wrong while loading the
          details. Please try again later.
        </p>

        <button
          onClick={() => navigate("/books")}
          className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          ← Back to Books
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-24 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Book Cover */}

          <div className="flex justify-center">
            <img
              src={book.bookCoverUrl}
              alt={book.title}
              className="w-full max-w-sm rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* Book Details */}

          <div>
            <h1 className="text-4xl font-bold text-gray-800">{book.title}</h1>

            <p className="text-xl text-gray-500 mt-2">by {book.author}</p>

            <div className="flex flex-wrap items-center gap-4 mt-6">
              <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
                {book.category}
              </span>

              <span className="text-3xl font-bold text-green-600">
                ₹{book.price}
              </span>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-semibold text-gray-800">
                Description
              </h2>

              <p className="mt-4 text-gray-600 leading-8">{book.description}</p>
            </div>

            <div className="mt-8 border-t pt-5">
              <p className="text-gray-500">
                <span className="font-semibold text-gray-700">Added On :</span>{" "}
                {new Date(book.createdAt).toLocaleDateString()}
              </p>
            </div>

            <button
              onClick={() => navigate("/books")}
              className="mt-10 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              ← Back to Books
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
