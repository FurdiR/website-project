import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/pages/GalleryPage.tsx
import { useEffect, useState } from "react";
import { getProducts } from "@/products";
import "./GalleryPage.css";
export default function GalleryPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [likeIds, setLikedIds] = useState([]);
    const [cart, setCart] = useState([]);
    useEffect(() => {
        getProducts()
            .then(setProducts)
            .finally(() => setLoading(false));
    }, []);
    const toggleLike = (product) => {
        if (!product.id)
            return; // extra safety, though id is now required
        const isLiked = likeIds.includes(product.id);
        if (isLiked) {
            // unlike → remove from likes + cart
            setLikedIds((prev) => prev.filter((id) => id !== product.id));
            setCart((prev) => prev.filter((c) => c.product.id !== product.id));
        }
        else {
            // like → add to likes + cart
            setLikedIds((prev) => [...prev, product.id]);
            setCart((prev) => [...prev, { product, quantity: 1 }]);
        }
    };
    if (loading) {
        return _jsx("p", { style: { padding: 16 }, children: "Loading products..." });
    }
    return (_jsxs("div", { className: "gallery-root", children: [_jsx("h1", { className: "gallery-title", children: "Shop" }), _jsx("div", { className: "gallery-grid", children: products.map((p) => {
                    const isLiked = p.id ? likeIds.includes(p.id) : false;
                    return (_jsxs("div", { className: "gallery-card", children: [_jsxs("div", { className: "gallery-img-wrap", children: [p.imageUrl && (_jsx("img", { src: p.imageUrl, alt: p.name, className: "gallery-img" })), _jsx("button", { type: "button", className: `like-btn ${isLiked ? "liked" : ""}`, onClick: () => toggleLike(p), children: isLiked ? "♥" : "♡" })] }), _jsxs("div", { className: "gallery-info", children: [_jsx("h3", { className: "gallery-name", children: p.name }), _jsx("p", { className: "gallery-desc", children: p.description }), _jsx("div", { className: "gallery-bottom", children: _jsxs("span", { className: "gallery-price", children: [p.price, " lei"] }) })] })] }, p.id ?? p.name));
                }) })] }));
}
