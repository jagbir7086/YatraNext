import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import api from "./api/axios";
import { AuthProvider } from "./context/AuthContext.jsx";
import { useAuth } from "./hooks/useAuth";
import "./index.css";

// Layout Components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Loader from "./components/Loader.jsx";

// Page Components
import Home from "./pages/home.jsx";
import Booking from "./pages/booking.jsx";
import BookingPage from "./pages/bookingpage.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Hotels from "./pages/hotels.jsx";
import Blogs from "./pages/blogs.jsx";
import Careers from "./pages/careers.jsx";
import Contact from "./pages/contact.jsx";
import Dashboard from "./pages/dashboard.jsx";
import Destinations from "./pages/destinations.jsx";

// Destination Components
import Hillstation from "./destinations/hillstation.jsx";
import Adventure from "./destinations/adventure.jsx";
import Familytrip from "./destinations/familytrip.jsx";
import Beachholiday from "./destinations/beachholiday.jsx";
import Kashmir from "./destinations/kashmir.jsx";
import Kerela from "./destinations/kerela.jsx";
import Rajasthan from "./destinations/rajasthan.jsx";
import Goa from "./destinations/goa.jsx";
import Dubai from "./destinations/dubai.jsx";
import Thailand from "./destinations/thailand.jsx";
import Europe from "./destinations/europe.jsx";
import Bali from "./destinations/bali.jsx";
import Switzerland from "./destinations/switzerland.jsx";
import Japan from "./destinations/japan.jsx";
import Maldives from "./destinations/maldives.jsx";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Loader />;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const AppContent = () => {
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await api.get("/health");
        console.log("Backend Connection:", res.data.status);
      } catch (err) {
        console.error("Backend Error: Unable to reach API server.", err);
      }
    };
    checkBackend();
  }, []);

  return (
    <Router>
      <div
        style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <Navbar />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route path="/booking" element={<Booking />} />
            <Route path="/bookingpage" element={<BookingPage />} />

            <Route
              path="/destinations"
              element={<Destinations title="Explore All Destinations" />}
            />
            <Route
              path="/themes"
              element={<Destinations title="Explore Travel Themes" />}
            />

            <Route path="/destinations/hillstation" element={<Hillstation />} />
            <Route path="/destinations/adventure" element={<Adventure />} />
            <Route path="/destinations/familytrip" element={<Familytrip />} />
            <Route
              path="/destinations/beachholiday"
              element={<Beachholiday />}
            />
            <Route path="/destinations/kashmir" element={<Kashmir />} />
            <Route path="/destinations/kerela" element={<Kerela />} />
            <Route path="/destinations/rajasthan" element={<Rajasthan />} />
            <Route path="/destinations/goa" element={<Goa />} />
            <Route path="/destinations/dubai" element={<Dubai />} />
            <Route path="/destinations/thailand" element={<Thailand />} />
            <Route path="/destinations/europe" element={<Europe />} />
            <Route path="/destinations/bali" element={<Bali />} />
            <Route path="/destinations/switzerland" element={<Switzerland />} />
            <Route path="/destinations/japan" element={<Japan />} />
            <Route path="/destinations/maldives" element={<Maldives />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
