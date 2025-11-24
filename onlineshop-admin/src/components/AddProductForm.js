import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { createProduct } from "@/products"; // <-- fixed path
const empty = { name: "", description: "", price: 0, quantity: 0, imageUrl: "", hidden: false };
export default function AddProductForm({ onCreated }) {
    const [form, setForm] = useState(empty);
    const [busy, setBusy] = useState(false);
    const onChange = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
    const onSubmit = async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
            const created = await createProduct(form);
            onCreated(created);
            setForm(empty);
        }
        catch (err) {
            alert("Failed to create product");
            console.error(err);
        }
        finally {
            setBusy(false);
        }
    };
    return (_jsxs("form", { onSubmit: onSubmit, style: { marginBottom: 16, display: "grid", gap: 8 }, children: [_jsx("input", { placeholder: "Name", value: form.name ?? "", onChange: (e) => onChange("name", e.target.value), required: true }), _jsx("input", { placeholder: "Description", value: form.description ?? "", onChange: (e) => onChange("description", e.target.value), required: true }), _jsx("input", { placeholder: "Price", type: "number", value: form.price ?? 0, onChange: (e) => onChange("price", e.currentTarget.value === "" ? 0 : e.currentTarget.valueAsNumber), required: true }), _jsx("input", { placeholder: "Quantity", type: "number", value: form.quantity ?? 0, onChange: (e) => onChange("quantity", e.currentTarget.value === "" ? 0 : e.currentTarget.valueAsNumber) }), _jsx("input", { placeholder: "ImageUrl", type: "text", value: form.imageUrl ?? "", onChange: (e) => onChange("imageUrl", e.target.value) }), _jsx("button", { type: "submit", disabled: busy, children: busy ? "Adding..." : "Add Product" })] }));
}
