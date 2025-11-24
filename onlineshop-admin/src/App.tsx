// src/App.tsx
import { Routes, Route, Link } from "react-router-dom";
import AdminPanel from "./pages/AdminPanel";
import GalleryPage from "./pages/GalleryPage";
import LoginScreen from "./pages/LoginScreen";


// we'll add this next

export default function App() {
  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: 16,
          padding: 16,
          borderBottom: "1px solid #ddd",
          marginBottom: 16,
        }}
      >
        <Link to="/">LoginScreen</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/shop">Shop</Link>
      </nav>

      <Routes>
        <Route path="/" element={<LoginScreen/>}/>
        <Route path="/shop" element={<GalleryPage />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </div>
  );
}
