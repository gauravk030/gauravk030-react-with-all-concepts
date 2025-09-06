import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Lazy imports (code-splitting)
const Home = lazy(() => import("../../component/pages/Home"));
const Dashboard = lazy(() => import("../../component/pages/Dashboard"));
const Settings = lazy(() => import("../../component/pages/Settings"));

export default function LazyApp() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>🚀 React.lazy + Suspense Example</h1>

        {/* Navigation */}
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link> |{" "}
          <Link to="/settings">Settings</Link>
        </nav>

        <hr />

        {/* Suspense wrapper to show fallback while loading */}
        <Suspense fallback={<p>⏳ Loading page...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}
