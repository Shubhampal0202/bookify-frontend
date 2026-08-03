import { Link } from "react-router-dom";
import FeaturedBooks from "../Components/FeaturedBooks";

function Home() {
  return (
    <div>
      <section className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-100 px-6">
        <h1 className="text-5xl font-bold text-center text-gray-800">
          Discover Your Next
          <span className="text-blue-600"> Favorite Book</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 text-center max-w-2xl">
          Explore programming, fiction, biography, science and thousands of
          other books all in one place.
        </p>

        <Link
          to="/books"
          className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Browse Books
        </Link>
      </section>
      <FeaturedBooks />
    </div>
  );
}

export default Home;
