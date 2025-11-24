import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct, type ProductDTO, hideProduct, restoreProduct } from "@/products";
import AddProductForm from "@/components/AddProductForm";
import ProductsList from "@/components/ProductsList";

// sa am un field boolean hidden(reprezinta daca un produs este sters sau nu)
// un login screen simplist
// aplicatia sa aiba rute-una pentru utilizator si una pt admin(doar pe baza de login) 
// shop bash
//persistenta 
// cand cumperi sa scazi din stoc 
// invata backend :)
//dirty flush -> detach la entitate 
// implementezi in backend jwt(e legat de sesiuni)


export default function AdminPanel() {
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // initial load
  useEffect(() => {
    (async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // when a product is created from the form
  const onCreated = async (p: ProductDTO) => {
    try {
      const saved = await createProduct(p);
      setProducts(prev => [saved, ...prev]);
    } catch (e) {
      alert((e as Error).message);
    }
  };

  // delete by id
  const onDelete = async (id?: number) => {
    if (id == null) return;
    if (!confirm("Delete this prod uct?")) return;
    const prev = products;
    setProducts(prev.filter(x => x.id !== id)); // optimistic
    try {
      await deleteProduct(id);
    } catch (e) {
      setProducts(prev); // rollback on failure
      alert((e as Error).message);
    }
  };

  // partial update by id
  const onUpdate = async (id: number, patch: Partial<ProductDTO>) => {
    const prev = products;
    setProducts(prev.map(x => (x.id === id ? { ...x, ...patch } : x))); // optimistic
    try {
      const updated = await updateProduct(id, patch);
      setProducts(curr => curr.map(x => (x.id === id ? updated : x)));
    } catch (e) {
      setProducts(prev); // rollback on failure
      alert((e as Error).message);
    }
  };

  if (loading) return <div style={{ padding: 24 }}>Loading…</div>;
  if (error) return <div style={{ padding: 24, color: "crimson" }}>Error: {error}</div>;

  return (
    <div style={{ maxWidth: 720, margin: "2rem auto", display: "grid", gap: 16 }}>
      <h1>Admin Panel</h1>
      <AddProductForm onCreated={onCreated} />
      <ProductsList products={products} onDelete={onDelete} onUpdate={onUpdate} onHide={hideProduct} onRestore={restoreProduct} />
    </div>
  );
}
