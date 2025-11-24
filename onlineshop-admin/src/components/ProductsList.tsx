import { use, useState } from "react";
import type { ProductDTO } from "../products";
import { getProducts,updateProduct,deleteProduct,hideProduct,restoreProduct } from "../products";
import { describe } from "node:test";

type Props = {
  products: ProductDTO[];
  onDelete: (id?: number) => void;
  onUpdate: (id: number, patch: Partial<ProductDTO>) => void;
  onHide:(id:number)=>void;
  onRestore:(id:number)=>void;
};

export default function ProductsList({ products, onDelete, onUpdate,onHide,onRestore }: Props) {
  console.log("ProductsList received products:", products);
  // Track inline edits per product id
  const [editing, setEditing] = useState<Record<number, Partial<ProductDTO>>>({});
  const[form,setForm]=useState({
    name:"",
    description:"",
    price:0,
    quantity:0,
    imageURL:"",
    hidden:false
  });

  const startEdit = (id?: number) => {
    if (id == null) return; // no editing for items without an id
    setEditing((e) => ({ ...e, [id]: {} }));
  };

  const cancelEdit = (id: number) => {
    setEditing((e) => {
      const { [id]: _omit, ...rest } = e;
      return rest;
    });
  };

  const patchLocal = <K extends keyof ProductDTO>(id: number, k: K, v: ProductDTO[K]) => {
    setEditing((e) => ({ ...e, [id]: { ...e[id], [k]: v } }));
  };

  const save = (id: number) => {
    const patch = editing[id];
    if (!patch) return;
    onUpdate(id, patch);
    cancelEdit(id);
  };

  if (!products.length) {
    return <div>No products yet.</div>;
  }

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {products.map((p, idx) => {
        const key = p.id ?? `tmp-${idx}`;
        const isEditing = p.id != null && editing[p.id] != null;

        const name = String(p.name ?? "");
        const description = String(p.description ?? "");
        const price = Number(p.price ?? 0);
        const quantity = Number(p.quantity ?? 0);
    

        return (
          <div
            key={key}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 12,
              display: "grid",
              gap: 8,
            }}
          >
            {!isEditing ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <strong>{name || "(no name)"}</strong>
                  <span>#{p.id ?? "new"}</span>
                </div>
                <div>{description}</div>
                <div style={{ display: "flex", gap: 16 }}>
                  <span><strong>Price:</strong> {price.toFixed(2)}</span>
                  <span><strong>Qty:</strong> {quantity}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => startEdit(p.id)} disabled={p.id == null}>
                    Edit
                  </button>
                  <button onClick={() => onDelete(p.id)}>Delete</button>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: "grid", gap: 8 }}>
                  <label>
                    Name
                    <input
                      value={String(editing[p.id!].name ?? name)}
                      onChange={(e) => patchLocal(p.id!, "name", e.target.value)}
                    />
                  </label>
                  <label>
                    Description
                    <input
                      value={String(editing[p.id!].description ?? description)}
                      onChange={(e) => patchLocal(p.id!, "description", e.target.value)}
                    />
                  </label>
                  <label>
                    Price (RON)
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={e => setForm({ ...form, price: Number(e.target.value) })}
                    />
                  </label>
                  <label>
                    Quantity
                    <input
                      type="number"
                      min="0"
                      value={form.quantity}
                      onChange={(e)=> setForm({...form,quantity:Number(e.target.value) })}
                      />
                  </label>
                  <div style={{color:p.hidden ? "crimson":"green"}}> {p.hidden ? "Hidden":"Visible"} </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => save(p.id!)}>Save</button>
                  <button onClick={()=> onRestore(p.id!)}>Restore</button>
                  <button onClick={()=>onHide(p.id!)}>Hide</button>
                  <button onClick={()=>onDelete(p.id)}>Delete</button>
                  <button onClick={() => cancelEdit(p.id!)}>Cancel</button>
                </div>
                <input 
                />

              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
