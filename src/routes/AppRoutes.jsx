import { Routes, Route } from "react-router-dom";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Books from "../pages/Books";
import MainLayout from "../layouts/MainLayout";
import AdminDashboard from "../pages/AdminDashboard";
import Profile from "../pages/Profile";
import ProtectedRoute from "../Components/ProtectedRoute";
import BookDetails from "../pages/BookDetails";
import ManageBooks from "../pages/ManageBooks";
import AddBook from "../pages/AddBook";
import UpdateBook from "../pages/UpdateBook";
import ManageUsers from "../pages/ManageUsers";
import AdminRoute from "../Components/AdminRoute";
import EditProfile from "../pages/EditProfile";
import PageNotFound from "../pages/PageNotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/books" element={<Books />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/user/profile" element={<Profile />} />
          <Route path="/user/edit-profile/:id" element={<EditProfile />} />

          <Route element={<AdminRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/manage-books" element={<ManageBooks />} />
            <Route path="/admin/books/add" element={<AddBook />} />
            <Route path="/admin/book/:id" element={<UpdateBook />} />
            <Route path="/admin/manage-users" element={<ManageUsers />} />
          </Route>
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
