import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Github from "./pages/Github";
import Tasks from "./pages/Tasks";
import Weather from "./pages/Weather";
import NotFound from "./pages/NotFound";
import { TasksProvider } from "./context/TasksContext";
import "./index.css";
import "./App.css";
import kineticLogo from "./assets/kinetic-logo.png";

function App() {
  return (
    <TasksProvider>
      <Router>
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">
            {/* Top Navbar Refactored: No search, clean classes, manual styles removed */}
            <header className="topbar topbar-header">
              <div className="topbar-title-wrapper">
                <img src={kineticLogo} alt="KineticDev Logo" className="topbar-logo" />
                <h2 className="text-xl font-bold tracking-tight">
                  KineticDev
                </h2>
              </div>

              <div className="topbar-actions">
                <button className="icon-btn">
                  <span className="material-symbols-outlined">
                    notifications
                  </span>
                </button>
                <div className="topbar-avatar">
                  <img src="./src/assets/man-photo-2.jpg" alt="" />
                </div>
              </div>
            </header>

            {/* Routes */}
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/github" element={<Github />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </Router>
    </TasksProvider>
  );
}

export default App;
