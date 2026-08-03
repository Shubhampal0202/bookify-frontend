import AppRoutes from "./routes/AppRoutes";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { useEffect } from "react";
import { getAuth } from "./api/authApi";
import { useDispatch } from "react-redux";
import { loginSuccess, setLoading } from "./redux/slices/authSlice";
import { Toaster } from "react-hot-toast";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await getAuth();
        dispatch(loginSuccess(data.user));
      } catch (err) {
        if (err.response?.status !== 401) {
          console.error(err);
        }
      } finally {
        dispatch(setLoading(false));
      }
    }
    fetchUser();
  }, [dispatch]);
  return (
    <>
      <Navbar />
      <AppRoutes />
      <Footer />
      <Toaster
        toastOptions={{
          duration: 3000,
          style: {
            background: "#333",
            color: "#fff",
          },
        }}
      />
    </>
  );
}

export default App;
