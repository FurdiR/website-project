import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct, hideProduct, restoreProduct } from "@/products";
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
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // initial load
    useEffect(() => {
        (async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            }
            catch (e) {
                setError(e.message);
            }
            finally {
                setLoading(false);
            }
        })();
    }, []);
    // when a product is created from the form
    const onCreated = async (p) => {
        try {
            const saved = await createProduct(p);
            setProducts(prev => [saved, ...prev]);
        }
        catch (e) {
            alert(e.message);
        }
    };
    // delete by id
    const onDelete = async (id) => {
        if (id == null)
            return;
        if (!confirm("Delete this prod uct?"))
            return;
        const prev = products;
        setProducts(prev.filter(x => x.id !== id)); // optimistic
        try {
            await deleteProduct(id);
        }
        catch (e) {
            setProducts(prev); // rollback on failure
            alert(e.message);
        }
    };
    // partial update by id
    const onUpdate = async (id, patch) => {
        const prev = products;
        setProducts(prev.map(x => (x.id === id ? { ...x, ...patch } : x))); // optimistic
        try {
            const updated = await updateProduct(id, patch);
            setProducts(curr => curr.map(x => (x.id === id ? updated : x)));
        }
        catch (e) {
            setProducts(prev); // rollback on failure
            alert(e.message);
        }
    };
    if (loading)
        return _jsx("div", { style: { padding: 24 }, children: "Loading\u2026" });
    if (error)
        return _jsxs("div", { style: { padding: 24, color: "crimson" }, children: ["Error: ", error] });
    return (_jsxs("div", { style: { maxWidth: 720, margin: "2rem auto", display: "grid", gap: 16 }, children: [_jsx("h1", { children: "Admin Panel" }), _jsx(AddProductForm, { onCreated: onCreated }), _jsx(ProductsList, { products: products, onDelete: onDelete, onUpdate: onUpdate, onHide: hideProduct, onRestore: restoreProduct })] }));
}
