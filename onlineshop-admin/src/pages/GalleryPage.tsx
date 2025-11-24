// src/pages/GalleryPage.tsx
import { useEffect, useState } from "react";
import { getProducts, ProductDTO } from "@/products";
import "./GalleryPage.css"; 

type CartItem = {
  product: ProductDTO;
  quantity: number;
};

export default function GalleryPage() {
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [likeIds, setLikedIds] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const toggleLike = (product: ProductDTO) => {
    if (!product.id) return; // extra safety, though id is now required

    const isLiked = likeIds.includes(product.id);

    if (isLiked) {
      // unlike → remove from likes + cart
      setLikedIds((prev) => prev.filter((id) => id !== product.id));
      setCart((prev) => prev.filter((c) => c.product.id !== product.id));
    } else {
      // like → add to likes + cart
     setLikedIds(prev => product.id !== undefined ? [...prev, product.id] : prev);

      setCart((prev) => [...prev, { product, quantity: 1 }]);
    }
  };

  if (loading) {
    return <p style={{ padding: 16 }}>Loading products...</p>;
  }

  return (
    <div className="gallery-root">
      <h1 className="gallery-title">Shop</h1>

      <div className="gallery-grid">
        {products.map((p) => {
          const isLiked = p.id ? likeIds.includes(p.id) : false;

          return (
            <div key={p.id ?? p.name} className="gallery-card">
              <div className="gallery-img-wrap">
                {p.imageUrl && (
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="gallery-img"
                  />
                )}

                <button
                  type="button"
                  className={`like-btn ${isLiked ? "liked" : ""}`}
                  onClick={() => toggleLike(p)}
                >
                  {isLiked ? "♥" : "♡"}
                </button>
              </div>

              <div className="gallery-info">
                <h3 className="gallery-name">{p.name}</h3>
                <p className="gallery-desc">{p.description}</p>

                <div className="gallery-bottom">
                  <span className="gallery-price">{p.price} lei</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
