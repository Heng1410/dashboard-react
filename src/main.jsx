import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetails from "./page/ProductDetails.jsx";
import Dashboard from "./dashboard/Dashboard.jsx";
import LoginPage from "./page/LoginPage.jsx";
import { AuthProvider } from "./hooks/useAuth.jsx";
import ProtectedRoute from "./component/ProtectedRoute.jsx";
import NoAuth from "./page/NoAuth.jsx";
import Firebase from "./page/Firebase.jsx";
import Portfolio from "./page/frontend/portfolio.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/noAuth" element={<NoAuth />} />
          <Route path="/firebase" element={<Firebase />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProtectedRoute>
                <ProductDetails />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  </StrictMode>
);
