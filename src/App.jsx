import axios from "axios";
import { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import "./App.css";
import AIWellnessChat from "./components/AIWellnessChat";
import BookCounseling from "./components/BookCounseling";
import Dashboard from "./components/Dashboard";
import LoginPage from "./components/LoginPage";
import MentalHealthScreening from "./components/MentalHealthScreening";
import PeerCommunity from "./components/PeerCommunity";
import PlaceholderPage from './components/PlaceholderPage';
import ResourcesHub from "./components/ResourcesHub";

const API_BASE_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:8001";

// Set axios defaults
axios.defaults.baseURL = API_BASE_URL;

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("mindwell_token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await axios.get("/api/me");
      setUser(response.data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      localStorage.removeItem("mindwell_token");
      delete axios.defaults.headers.common["Authorization"];
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (token, userData) => {
    localStorage.setItem("mindwell_token", token);
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("mindwell_token");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              user ? (
                <Dashboard user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/screening"
            element={
              user ? (
                <MentalHealthScreening user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/resources"
            element={
              user ? (
                <ResourcesHub user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/ai-chat"
            element={
              user ? (
                <AIWellnessChat user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/community"
            element={
              user ? (
                <PeerCommunity user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/profile"
            element={
              user ? (
                <PlaceholderPage
                  user={user}
                  onLogout={handleLogout}
                  title="My Profile"
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/mood-map"
            element={
              user ? (
                <PlaceholderPage
                  user={user}
                  onLogout={handleLogout}
                  title="Campus Mood Map"
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/wellness-twin"
            element={
              user ? (
                <PlaceholderPage
                  user={user}
                  onLogout={handleLogout}
                  title="Wellness Twin"
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/privacy"
            element={
              user ? (
                <PlaceholderPage
                  user={user}
                  onLogout={handleLogout}
                  title="Privacy Center"
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/counseling"
            element={
              user ? (
                <BookCounseling user={user} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
