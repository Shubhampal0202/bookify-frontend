import { useEffect, useState } from "react";
import { getBookDetails } from "../api/bookApi";
import { useNavigate, useParams } from "react-router-dom";
import { updateBook } from "../api/adminApi";
import Loader from "../Components/Loader";
import { getErrorMessage } from "../utils/errorHandler";
import toast from "react-hot-toast";

function UpdateBook() {
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    price: "",
  });

  const [bookCover, setBookCover] = useState(null);
  const [preview, setPreview] = useState("");
  const [pageLoading, setPageLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [initialBookData, setInitialBookData] = useState(null);
  const [error, setError] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  function handleChange(e) {
    setBookData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setBookCover(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitLoading) return;
    if (
      !bookData.title ||
      !bookData.author ||
      !bookData.description ||
      !bookData.category ||
      !bookData.price
    ) {
      toast.error("All fields are required");
      return;
    }
    try {
      setSubmitLoading(true);

      const formData = new FormData();

      formData.append("title", bookData.title);
      formData.append("author", bookData.author);
      formData.append("description", bookData.description);
      formData.append("category", bookData.category);
      formData.append("price", bookData.price);

      if (bookCover) {
        formData.append("bookCover", bookCover);
      }
      const data = await updateBook(id, formData);
      toast.success(data.message);
      if (data.success) {
        navigate("/admin/manage-books");
      }
    } catch (err) {
      console.error(err);
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitLoading(false);
    }
  }

  function handleCancel() {
    setBookData({
      title: initialBookData.title,
      author: initialBookData.author,
      description: initialBookData.description,
      category: initialBookData.category,
      price: initialBookData.price,
    });
    setBookCover(null);
    setPreview(initialBookData.bookCoverUrl);
  }

  useEffect(() => {
    async function fetchBook() {
      try {
        const data = await getBookDetails(id);
        setBookData({
          title: data.book.title,
          author: data.book.author,
          description: data.book.description,
          category: data.book.category,
          price: data.book.price,
        });
        setInitialBookData(data.book);
        setPreview(data.book.bookCoverUrl);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setPageLoading(false);
      }
    }
    fetchBook();
  }, [id]);

  if (pageLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-10 max-w-lg w-full text-center">
          <div className="text-6xl mb-4">⚠️</div>

          <h2 className="text-3xl font-bold text-gray-800">
            Unable to load book
          </h2>

          <p className="text-gray-500 mt-3">
            We couldn't load this book for editing. It may have been removed or
            something went wrong.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <button
              onClick={() => navigate("/admin/manage-books")}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Back to Manage Books
            </button>

            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-24 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800">Update Book</h1>

        <p className="text-gray-500 mt-2">Update the details of this book.</p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* Title */}

          <div>
            <label className="block font-medium mb-2">Book Title</label>

            <input
              type="text"
              name="title"
              value={bookData.title}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Author */}

          <div>
            <label className="block font-medium mb-2">Author</label>

            <input
              type="text"
              name="author"
              value={bookData.author}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}

          <div>
            <label className="block font-medium mb-2">Description</label>

            <textarea
              rows="5"
              name="description"
              value={bookData.description}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category + Price */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-medium mb-2">Category</label>

              <select
                name="category"
                value={bookData.category}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 bg-white"
              >
                <option value="Programming">Programming</option>
                <option value="Fiction">Fiction</option>
                <option value="Biography">Biography</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Self Help">Self Help</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">Price</label>

              <input
                type="number"
                name="price"
                value={bookData.price}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Current Cover */}

          <div>
            <label className="block font-medium mb-2">Current Book Cover</label>

            <img
              src={preview}
              alt="Book Cover"
              className="w-40 h-56 object-cover rounded-lg border"
            />
          </div>

          {/* New Cover */}

          <div>
            <label className="block font-medium mb-2">Change Book Cover</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full border rounded-lg px-4 py-3 bg-white"
            />
          </div>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              disabled={submitLoading}
              type="submit"
              className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
            >
              {submitLoading ? "Updating..." : "Update Book"}
            </button>

            <button
              type="button"
              disabled={submitLoading}
              className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateBook;
