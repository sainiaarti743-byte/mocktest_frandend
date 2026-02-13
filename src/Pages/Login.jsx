import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [email ,setEmail] = useState("");
  const [password ,setPassword] = useState("");
  const [loading ,setLoading] = useState(false);
  const navigate = useNavigate();

 const handleLogin = async () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://mocktest-backend-du9d.onrender.com/api/user/admin/login",
        { email, password }
      );
      console.log('res',res)
      localStorage.setItem("token", res.data.token);

      localStorage.setItem("admin", JSON.stringify(res.data.admin));

      navigate("/dashboard");  

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: '350px' }}>
        <h4 className="text-center mb-3">Admin Login</h4>

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input type="password" className="form-control mb-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  )
}

