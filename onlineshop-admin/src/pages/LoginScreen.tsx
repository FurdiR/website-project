import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginScreen.css";

type Mode = "login" | "register";

const LoginScreen: React.FC = () => {
  const [mode, setMode] = useState<Mode>("login");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ---------------- LOGIN ----------------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Login failed!");
      }

      const data = await response.json();
      console.log("Logged in: ", data);

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      const rawRole: string = data.role || "";
      const cleanRole = rawRole.startsWith("ROLE_")
        ? rawRole.substring(5)
        : rawRole;

      alert(`Login successful as ${cleanRole}`);

      if (cleanRole === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/shop");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- REGISTER (CREATE ACCOUNT) ----------------
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Registration failed");
      }

      alert("Account created successfully. You can now log in.");
      // switch back to login mode and clear password fields
      setMode("login");
      setPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // choose which handler + title + button text based on mode
  const onSubmit = mode === "login" ? handleLogin : handleRegister;
  const title = mode === "login" ? "Login" : "Create Account";
  const submitLabel = mode === "login" ? "Login" : "Sign Up";

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={onSubmit}>
        {/* small tabs to switch between modes */}
        <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
          <button
            type="button"
            onClick={() => setMode("login")}
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 6,
              border: "none",
              fontWeight: "bold",
              background: mode === "login" ? "#0d6efd" : "#eee",
              color: mode === "login" ? "#fff" : "#333",
              cursor: "pointer",
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            style={{
              flex: 1,
              padding: 8,
              borderRadius: 6,
              border: "none",
              fontWeight: "bold",
              background: mode === "register" ? "#0d6efd" : "#eee",
              color: mode === "register" ? "#fff" : "#333",
              cursor: "pointer",
            }}
          >
            Create account
          </button>
        </div>

        <h2>{title}</h2>

        {/* Username */}
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Confirm password only in register mode */}
        {mode === "register" && (
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
        )}

        {error && <div className="error">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? (mode === "login" ? "Logging in..." : "Creating...") : submitLabel}
        </button>
      </form>
    </div>
  );
};

export default LoginScreen;
