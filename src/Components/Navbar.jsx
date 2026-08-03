import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createInitials } from "../utils/createInitials";
import { logout } from "../redux/slices/authSlice";
import { userLogout } from "../api/authApi";
import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { getErrorMessage } from "../utils/errorHandler";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      setOpenDropdown(false);
      const data = await userLogout();
      if (data.success) {
        dispatch(logout());
        toast.success(data.message);

        navigate("/login");
      }
      toast.success(data.message);
    } catch (err) {
      console.error(err);
      toast.error(getErrorMessage());
    }
  }

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-3 sm:px-6">
        <Link to="/" className="text-xl sm:text-2xl font-bold text-blue-600">
          📚 Bookify
        </Link>

        <div className="flex items-center gap-3 sm:gap-8">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Home
          </Link>

          <Link
            to="/books"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Books
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setOpenDropdown((prev) => !prev)}>
                {user.profileUrl ? (
                  <img
                    src={user.profileUrl}
                    alt="profile"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-blue-500"
                  />
                ) : (
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                    {createInitials(user.username)}
                  </div>
                )}
              </button>

              {openDropdown && (
                <div className="absolute right-0 mt-2 w-44 sm:w-52 bg-white rounded-lg shadow-lg border overflow-hidden">
                  <Link
                    to="/user/profile"
                    className="block px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base hover:bg-gray-100"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Profile
                  </Link>

                  {user.role === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      className="block px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base hover:bg-gray-100"
                      onClick={() => setOpenDropdown(false)}
                    >
                      Admin Dashboard
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-blue-600 font-medium text-sm sm:text-base"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 text-sm sm:text-base"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
