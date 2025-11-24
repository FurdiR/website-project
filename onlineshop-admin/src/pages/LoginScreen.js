import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginScreen.css";
const LoginScreen = () => {
    const [mode, setMode] = useState("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    // ---------------- LOGIN ----------------
    const handleLogin = async (e) => {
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
            const rawRole = data.role || "";
            const cleanRole = rawRole.startsWith("ROLE_")
                ? rawRole.substring(5)
                : rawRole;
            alert(`Login successful as ${cleanRole}`);
            if (cleanRole === "ADMIN") {
                navigate("/admin");
            }
            else {
                navigate("/shop");
            }
        }
        catch (err) {
            setError(err.message || "Something went wrong!");
        }
        finally {
            setLoading(false);
        }
    };
    // ---------------- REGISTER (CREATE ACCOUNT) ----------------
    const handleRegister = async (e) => {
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
        }
        catch (err) {
            setError(err.message || "Something went wrong");
        }
        finally {
            setLoading(false);
        }
    };
    // choose which handler + title + button text based on mode
    const onSubmit = mode === "login" ? handleLogin : handleRegister;
    const title = mode === "login" ? "Login" : "Create Account";
    const submitLabel = mode === "login" ? "Login" : "Sign Up";
    return (_jsx("div", { className: "login-container", children: _jsxs("form", { className: "login-card", onSubmit: onSubmit, children: [_jsxs("div", { style: { display: "flex", gap: 16, marginBottom: 16 }, children: [_jsx("button", { type: "button", onClick: () => setMode("login"), style: {
                                flex: 1,
                                padding: 8,
                                borderRadius: 6,
                                border: "none",
                                fontWeight: "bold",
                                background: mode === "login" ? "#0d6efd" : "#eee",
                                color: mode === "login" ? "#fff" : "#333",
                                cursor: "pointer",
                            }, children: "Login" }), _jsx("button", { type: "button", onClick: () => setMode("register"), style: {
                                flex: 1,
                                padding: 8,
                                borderRadius: 6,
                                border: "none",
                                fontWeight: "bold",
                                background: mode === "register" ? "#0d6efd" : "#eee",
                                color: mode === "register" ? "#fff" : "#333",
                                cursor: "pointer",
                            }, children: "Create account" })] }), _jsx("h2", { children: title }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Username" }), _jsx("input", { type: "text", value: username, onChange: (e) => setUsername(e.target.value), required: true })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Password" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true })] }), mode === "register" && (_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Confirm Password" }), _jsx("input", { type: "password", value: confirmPassword, onChange: (e) => setConfirmPassword(e.target.value), required: true })] })), error && _jsx("div", { className: "error", children: error }), _jsx("button", { type: "submit", disabled: loading, children: loading ? (mode === "login" ? "Logging in..." : "Creating...") : submitLabel })] }) }));
};
export default LoginScreen;
