import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100 bg-white text-center"
      style={{
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <h1 className="display-1 fw-bold text-dark">404</h1>
      <h3 className="fw-semibold text-primary">
        Page Not Found{" "}
        <span role="img" aria-label="sad">
          🙄
        </span>
      </h3>
      <p className="text-dark mb-4">
        We couldn’t find the page you are looking for
      </p>

      {/* Illustration */}
      <img
        src="https://cdn.prod.website-files.com/5da70381d683d96229e885d1/5f8e9085332201c1c206d641_proje_yoneticisi.png"
        alt="404 Illustration"
        className="img-fluid mb-4"
        style={{ maxWidth: "320px" }}
      />

      {/* Back Button */}
      <button
        className="btn btn-primary px-4 py-2 fw-semibold shadow-sm"
        onClick={() => navigate("/")}
      >
        Back To Home
      </button>
    </div>
  );
}
