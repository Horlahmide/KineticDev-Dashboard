import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useTasks } from "../context/TasksContext";
import "./Dashboard.css";

const Dashboard = () => {
  const { stats } = useTasks();
  const { total, completedCount, pct } = stats;
  const progressRef = useRef(null);

  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.setProperty('--progress', `${pct}%`);
    }
  }, [pct]);

  return (
    <div className="page-container">
      {/* Hero Section */}
      <header className="dashboard-hero">
        <div className="dashboard-hero-text">
          <h2 className="dashboard-title">
            Developer Command Center
          </h2>
          <p className="dashboard-subtitle">
            Monitoring your personal engineering ecosystem.
          </p>
        </div>
        
        {/* Weather Preview */}
        <div className="weather-chip">
          <span className="material-symbols-outlined text-primary">cloud</span>
          <div className="weather-chip-info">
            <p className="weather-chip-label">
              Local Weather
            </p>
            <p className="weather-chip-value">18°C Sunny • SF</p>
          </div>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <section className="dashboard-grid">
        {/* Task Progress Card */}
        <div className="dashboard-productivity-card card-glass">
          <div className="dashboard-productivity-header">
            <div className="dashboard-header-title">
              <span className="material-symbols-outlined text-primary">
                analytics
              </span>
              <h3 className="text-lg font-bold">Productivity Overview</h3>
            </div>
            <span className="dashboard-live-badge">
              Live Sync
            </span>
          </div>

          <div className="dashboard-productivity-body">
            <p className="text-muted">
              A simple look at your overall workflow and task completion limits.
            </p>

            <div className="dashboard-progress-wrapper">
              <div className="dashboard-progress-header">
                <span>Total Task Progress</span>
                <span className="text-primary">{pct}%</span>
              </div>
              <div className="dashboard-progress-track" ref={progressRef}>
                <div className="dashboard-progress-fill glow-line"></div>
              </div>
            </div>

            <div className="dashboard-stat-grid">
              <div className="card-highest dashboard-stat-card">
                <span className="material-symbols-outlined text-secondary dashboard-stat-icon">
                  checklist
                </span>
                <p className="text-2xl font-bold">{total}</p>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Total Tasks
                </p>
              </div>
              <div className="card-highest dashboard-stat-card">
                <span className="material-symbols-outlined text-primary dashboard-stat-icon">
                  task_alt
                </span>
                <p className="text-2xl font-bold">{completedCount}</p>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Completed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Quick Links */}
        <div className="dashboard-workflow-card card-glass">
          <h3 className="text-lg font-bold">Dev Workflow</h3>
          <div className="dashboard-workflow-list">
            <NavLink
              to="/github"
              className="dashboard-workflow-link card-highest"
            >
              <div className="dashboard-workflow-info">
                <div className="dashboard-workflow-icon dashboard-workflow-icon--primary text-primary">
                  <span className="material-symbols-outlined">code</span>
                </div>
                <p className="font-bold">GitHub Search</p>
                <p className="text-xs text-muted">Monitor repositories</p>
              </div>
              <span className="material-symbols-outlined text-muted">
                open_in_new
              </span>
            </NavLink>

            <NavLink
              to="/tasks"
              className="dashboard-workflow-link card-highest"
            >
              <div className="dashboard-workflow-info">
                <div className="dashboard-workflow-icon dashboard-workflow-icon--secondary text-secondary">
                  <span className="material-symbols-outlined">terminal</span>
                </div>
                <p className="font-bold">Manage Tasks</p>
                <p className="text-xs text-muted">System Ready</p>
              </div>
              <span className="material-symbols-outlined text-muted">
                open_in_new
              </span>
            </NavLink>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <NavLink
        to="/tasks"
        className="dashboard-fab kinetic-btn"
      >
        <span className="material-symbols-outlined">bolt</span>
      </NavLink>
    </div>
  );
};

export default Dashboard;
