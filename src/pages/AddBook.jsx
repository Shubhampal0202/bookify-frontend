import { useState } from "react";
import { addBook } from "../api/adminApi";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { getErrorMessage } from "../utils/errorHandler";
import toast from "react-hot-toast";

function AddBook() {
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    price: "",
  });

  const [bookCover, setBookCover] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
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
  function handleCancel() {
    setBookData({
      title: "",
      author: "",
      description: "",
      category: "",
      price: "",
    });
    setBookCover(null);
    setPreview("");

    fileInputRef.current.value = "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    const formData = new FormData();

    formData.append("title", bookData.title);
    formData.append("author", bookData.author);
    formData.append("description", bookData.description);
    formData.append("category", bookData.category);
    formData.append("price", bookData.price);
    formData.append("bookCover", bookCover);

    try {
      setLoading(true);
      const data = await addBook(formData);
      toast.success(data.message);
      if (data.success) {
        navigate("/books");
      }
    } catch (err) {
      console.error(err);
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-gray-100 py-24 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800">Add New Book</h1>

        <p className="text-gray-500 mt-2">
          Fill the details below to add a new book.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* Title */}

          <div>
            <label className="block font-medium mb-2">Book Title</label>

            <input
              type="text"
              name="title"
              value={bookData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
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
              placeholder="Enter author name"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Description */}

          <div>
            <label className="block font-medium mb-2">Description</label>

            <textarea
              name="description"
              value={bookData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Enter description"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </div>

          {/* Category & Price */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-medium mb-2">Category</label>

              <select
                className="w-full border rounded-lg px-4 py-3 bg-white"
                name="category"
                value={bookData.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>Programming</option>
                <option>Fiction</option>
                <option>Biography</option>
                <option>Science</option>
                <option>History</option>
                <option>Self Help</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">Price</label>

              <input
                type="number"
                name="price"
                value={bookData.price}
                onChange={handleChange}
                placeholder="Enter price"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Book Cover */}

          <div>
            <label className="block font-medium mb-2">Book Cover</label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full border rounded-lg px-4 py-3 bg-white"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 w-40 h-56 object-cover rounded-lg border"
              />
            )}
          </div>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 py-3 rounded-lg text-white transition
                ${
                  loading
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {loading ? "Adding..." : "Add Book"}
            </button>

            <button
              type="button"
              disabled={loading}
              className={`flex-1 border border-gray-300 py-3 rounded-lg transition ${
                loading ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
              }`}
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

export default AddBook;
