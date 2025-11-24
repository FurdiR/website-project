import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
export default function ProductsList({ products, onDelete, onUpdate, onHide, onRestore }) {
    // Track inline edits per product id
    const [editing, setEditing] = useState({});
    const [form, setForm] = useState({
        name: "",
        description: "",
        price: 0,
        quantity: 0,
        imageURL: "",
        hidden: false
    });
    const startEdit = (id) => {
        if (id == null)
            return; // no editing for items without an id
        setEditing((e) => ({ ...e, [id]: {} }));
    };
    const cancelEdit = (id) => {
        setEditing((e) => {
            const { [id]: _omit, ...rest } = e;
            return rest;
        });
    };
    const patchLocal = (id, k, v) => {
        setEditing((e) => ({ ...e, [id]: { ...e[id], [k]: v } }));
    };
    const save = (id) => {
        const patch = editing[id];
        if (!patch)
            return;
        onUpdate(id, patch);
        cancelEdit(id);
    };
    if (!products.length) {
        return _jsx("div", { children: "No products yet." });
    }
    return (_jsx("div", { style: { display: "grid", gap: 12 }, children: products.map((p, idx) => {
            const key = p.id ?? `tmp-${idx}`;
            const isEditing = p.id != null && editing[p.id] != null;
            const name = String(p.name ?? "");
            const description = String(p.description ?? "");
            const price = Number(p.price ?? 0);
            const quantity = Number(p.quantity ?? 0);
            return (_jsx("div", { style: {
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    padding: 12,
                    display: "grid",
                    gap: 8,
                }, children: !isEditing ? (_jsxs(_Fragment, { children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 8 }, children: [_jsx("strong", { children: name || "(no name)" }), _jsxs("span", { children: ["#", p.id ?? "new"] })] }), _jsx("div", { children: description }), _jsxs("div", { style: { display: "flex", gap: 16 }, children: [_jsxs("span", { children: [_jsx("strong", { children: "Price:" }), " ", price.toFixed(2)] }), _jsxs("span", { children: [_jsx("strong", { children: "Qty:" }), " ", quantity] })] }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("button", { onClick: () => startEdit(p.id), disabled: p.id == null, children: "Edit" }), _jsx("button", { onClick: () => onDelete(p.id), children: "Delete" })] })] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { style: { display: "grid", gap: 8 }, children: [_jsxs("label", { children: ["Name", _jsx("input", { value: String(editing[p.id].name ?? name), onChange: (e) => patchLocal(p.id, "name", e.target.value) })] }), _jsxs("label", { children: ["Description", _jsx("input", { value: String(editing[p.id].description ?? description), onChange: (e) => patchLocal(p.id, "description", e.target.value) })] }), _jsxs("label", { children: ["Price (RON)", _jsx("input", { type: "number", min: "0", step: "0.01", value: form.price, onChange: e => setForm({ ...form, price: Number(e.target.value) }) })] }), _jsxs("label", { children: ["Quantity", _jsx("input", { type: "number", min: "0", value: form.quantity, onChange: (e) => setForm({ ...form, quantity: Number(e.target.value) }) })] }), _jsxs("div", { style: { color: p.hidden ? "crimson" : "green" }, children: [" ", p.hidden ? "Hidden" : "Visible", " "] })] }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("button", { onClick: () => save(p.id), children: "Save" }), _jsx("button", { onClick: () => onRestore(p.id), children: "Restore" }), _jsx("button", { onClick: () => onHide(p.id), children: "Hide" }), _jsx("button", { onClick: () => onDelete(p.id), children: "Delete" }), _jsx("button", { onClick: () => cancelEdit(p.id), children: "Cancel" })] }), _jsx("input", {})] })) }, key));
        }) }));
}
