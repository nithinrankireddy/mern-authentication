import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setUserEmail }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    const msg = await res.text();

    if (res.ok) {
      setUserEmail(email);
      navigate("/profile"); // 🚀 AUTO REDIRECT
    } else {
      alert(msg);
    }
  };

  return (
    <div className="card fade-in">
      <h2>Welcome Back</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button>Login</button>
      </form>

      <p className="link" onClick={() => navigate("/signup")}>
        Don’t have an account? Signup
      </p>
    </div>
  );
}

export default Login;
