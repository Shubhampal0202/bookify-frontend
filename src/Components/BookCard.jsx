import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={book.bookCoverUrl}
        alt="Book"
        className="w-full h-44 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {book.title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">{book.author}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-sm bg-gray-100 px-2 py-1 rounded">
            {book.category}
          </span>

          <span className="text-lg font-bold text-green-600">
            ₹{book.price}
          </span>
        </div>

        <Link
          to={`/book/${book._id}`}
          className="block mt-4 text-center bg-gray-800 text-white py-2 rounded-md hover:bg-gray-900 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
