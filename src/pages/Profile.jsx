import { useEffect, useState } from "react";
import api from "../api/axios";
import { useDispatch, useSelector } from "react-redux";
import { getProfileData } from "../redux/slices/profileSlice";
import { createInitials } from "../utils/createInitials";
import { Link } from "react-router-dom";
import Loader from "../Components/Loader";

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.profile.user);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    async function fetchUserProfileData() {
      try {
        const res = await api.get("/user/profile");
        dispatch(getProfileData(res.data.user));
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchUserProfileData();
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-10 max-w-lg w-full text-center">
          <div className="text-6xl mb-4">⚠️</div>

          <h2 className="text-3xl font-bold text-gray-800">
            Unable to load profile
          </h2>

          <p className="text-gray-500 mt-3">
            Something went wrong while loading your profile. Please try again
            later.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Avatar */}
          <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center text-5xl font-bold text-blue-600">
            {user?.profileUrl ? (
              <img
                src={user?.profileUrl}
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              createInitials(user ? user.username : "")
            )}
          </div>

          {/* User Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{user?.username}</h1>

            <p className="text-gray-500 mt-2">{user?.email}</p>

            <span className="inline-block mt-4 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
              {user?.role}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t my-8"></div>

        {/* Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500 text-sm">Joined On</p>
            <p className="font-medium">
              {new Date(user?.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Username</p>
            <p className="font-medium">{user?.username}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">{user?.email}</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-10">
          <Link
            to={`/user/edit-profile/${user?._id}`}
            className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Edit Profile
          </Link>

          <button className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition">
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
