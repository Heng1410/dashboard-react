import React from "react";

function NoAuth() {
  const goToLogin = () => {
    window.location.href = "/";
  };
  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center p-3">
      <div className="border rounded p-4 shadow-sm" style={{ maxWidth: 420 }}>
        <h1 className="mb-3">Access Denied</h1>
        <p className="mb-4">You need to be signed in to view this page.</p>
        <div className="d-flex justify-content-center gap-2">
          <button className="btn btn-primary" onClick={goToLogin}>
            Go to Login
          </button>
          <button className="btn btn-outline-secondary" onClick={goHome}>
            Back Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoAuth;
