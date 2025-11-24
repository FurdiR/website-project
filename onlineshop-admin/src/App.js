import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/App.tsx
import { Routes, Route, Link } from "react-router-dom";
import AdminPanel from "./pages/AdminPanel";
import GalleryPage from "./pages/GalleryPage";
import LoginScreen from "./pages/LoginScreen";
// we'll add this next
export default function App() {
    return (_jsxs("div", { children: [_jsxs("nav", { style: {
                    display: "flex",
                    gap: 16,
                    padding: 16,
                    borderBottom: "1px solid #ddd",
                    marginBottom: 16,
                }, children: [_jsx(Link, { to: "/", children: "LoginScreen" }), _jsx(Link, { to: "/admin", children: "Admin" }), _jsx(Link, { to: "/shop", children: "Shop" })] }), _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(LoginScreen, {}) }), _jsx(Route, { path: "/shop", element: _jsx(GalleryPage, {}) }), _jsx(Route, { path: "/admin", element: _jsx(AdminPanel, {}) })] })] }));
}
