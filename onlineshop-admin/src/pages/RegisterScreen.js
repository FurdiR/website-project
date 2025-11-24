import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginScreen.css";
const RegisterScreen = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        if (password !== confirmPassword) { //means STRICT INEQUALITY
            setError("Passwords do not match!");
            return;
        }
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });
            if (!response.ok) {
                const text = await response.text();
                throw new Error(text || "Registration failed!");
            }
            alert(`Account created successfully.You can now log in.`);
            navigate("/");
        }
        catch (err) {
            setError(err.message || "Something went wrong!");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "login-container", children: _jsxs("form", { className: "login-card", onSubmit: handleSubmit, children: [_jsx("h2", { children: "Create Account" }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Username" }), _jsx("input", { type: "text", value: username, onChange: (e) => setUsername(e.target.value), required: true })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Password" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true })] }), error && _jsx("div", { className: "error", children: error }), _jsx("button", { type: "submit", disabled: loading, children: loading ? "Creating account..." : "Sign up" }), _jsx("p", { style: { marginTop: 12, fontSize: 14 } })] }) }));
};
export default RegisterScreen;
