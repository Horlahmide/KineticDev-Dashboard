import React from "react";
import { NavLink } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="page-container notfound-container">
      <div className="card-glass error-card flex justify-center items-center flex-col text-center notfound-card">
        <span className="material-symbols-outlined text-primary notfound-icon">
          wifi_off
        </span>
        <h2 className="text-4xl font-extrabold mb-2">System Error 404</h2>
        <p className="text-lg text-muted mb-8 error-text">
          The requested module path does not exist in the Kinetic OS registry.
        </p>

        <NavLink to="/" className="kinetic-btn">
          <span className="material-symbols-outlined">home</span>
          Return to Dashboard
        </NavLink>
      </div>
    </div>
  );
};

export default NotFound;
