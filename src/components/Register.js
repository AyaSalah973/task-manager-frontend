import { useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register", { name, email, password });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
    setLoading(false);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark">
      <div className="bg-white rounded-4 shadow-lg p-5" style={{ maxWidth: "450px", width: "100%" }}>
        <div className="text-center mb-4">
          <div className="bg-gradient bg-purple rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: "70px", height: "70px" }}>
            <i className="bi bi-person-plus-fill " style={{ fontSize: "36px" }}></i>
          </div>
        </div>
        <h2 className="text-center fw-bold mb-2">Create Account</h2>
        <p className="text-center text-muted mb-4">Join TaskFlow to manage your tasks</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 position-relative">
            <i className="bi bi-person position-absolute text-purple" style={{ left: "12px", top: "12px", fontSize: "20px" }}></i>
            <input
              type="text"
              className="form-control ps-5 py-3 rounded-pill bg-light border-0"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 position-relative">
            <i className="bi bi-envelope position-absolute text-purple" style={{ left: "12px", top: "12px", fontSize: "20px" }}></i>
            <input
              type="email"
              className="form-control ps-5 py-3 rounded-pill bg-light border-0"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4 position-relative">
            <i className="bi bi-lock position-absolute text-purple" style={{ left: "12px", top: "12px", fontSize: "20px" }}></i>
            <input
              type={showPassword ? "text" : "password"} 
              className="form-control ps-5 pe-5 py-3 rounded-pill bg-light border-0"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <i
              className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} position-absolute text-purple cursor-pointer`}
              style={{ right: "15px", top: "12px", fontSize: "20px" }}
              onClick={togglePasswordVisibility}
            ></i>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary text-white w-100 py-3 rounded-pill d-flex align-items-center justify-content-center gap-2 fw-semibold shadow-sm"
          >
            <i className="bi bi-person-plus"></i>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
        {error && <div className="alert alert-danger mt-3 text-center">{error}</div>}
        <p className="text-center text-muted mt-4 mb-0">
          Already have an account?{" "}
          <a href="/login" className="text-purple fw-semibold text-decoration-none">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}