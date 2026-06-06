import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import {
  AuthProvider
} from "./context/AuthContext";

import {
  ThemeProvider
} from "./context/ThemeContext";

import ProtectedRoute
from "./routes/ProtectedRoutes";

import Login
from "./pages/Login";

import Register
from "./pages/Register";

import Home
from "./pages/Home";

import Profile
from "./pages/Profile";

import EditProfile
from "./pages/EditProfile";

import {
  Toaster
} from "react-hot-toast";

function App() {

  return (
    <BrowserRouter>

      <ThemeProvider>

        <AuthProvider>

          <Toaster />

          <Routes>

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={
                <Register />
              }
            />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile/:id"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/edit-profile"
              element={
                <ProtectedRoute>
                  <EditProfile />
                </ProtectedRoute>
              }
            />

          </Routes>

        </AuthProvider>

      </ThemeProvider>

    </BrowserRouter>
  );
}

export default App;