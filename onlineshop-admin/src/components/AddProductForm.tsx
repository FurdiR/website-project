import { useState } from "react";
import { createProduct, ProductDTO } from "@/products"; // <-- fixed path

const empty: ProductDTO = { name: "", description: "", price: 0, quantity: 0 ,imageUrl:"",hidden:false};

export default function AddProductForm({ onCreated }: { onCreated: (p: ProductDTO) => void }) {
  const [form, setForm] = useState<ProductDTO>(empty);
  const [busy, setBusy] = useState(false);

  const onChange = <K extends keyof ProductDTO>(k: K, v: ProductDTO[K]) =>
    setForm(prev => ({ ...prev, [k]: v })); 

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const created = await createProduct(form);
      onCreated(created);
      setForm(empty);
    } catch (err) {
      alert("Failed to create product");
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ marginBottom: 16, display: "grid", gap: 8 }}>
      <input
        placeholder="Name"
        value={form.name ?? ""}
        onChange={(e) => onChange("name", e.target.value as ProductDTO["name"])}
        required
      />
      <input
        placeholder="Description"
        value={form.description ?? ""}
        onChange={(e) => onChange("description", e.target.value as ProductDTO["description"])}
        required
      />
      <input
        placeholder="Price"
        type="number"
        value={form.price ?? 0}
        onChange={(e) => onChange("price", e.currentTarget.value === "" ? 0 : e.currentTarget.valueAsNumber)}
        required
      />
      <input
        placeholder="Quantity"
        type="number"
        value={form.quantity ?? 0}
        onChange={(e) => onChange("quantity", e.currentTarget.value === "" ? 0 : e.currentTarget.valueAsNumber)}
      />
      <input 
      placeholder="ImageUrl"
      type="text"
      value={form.imageUrl ?? ""}
      onChange={(e)=>onChange("imageUrl",e.target.value as ProductDTO["imageUrl"])}
      />
      <button type="submit" disabled={busy}>{busy ? "Adding..." : "Add Product"}</button>
    </form>
  );
}
