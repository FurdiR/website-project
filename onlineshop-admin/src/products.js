const BASE = "http://localhost:8080";
const PRODUCTS = `${BASE}/products`;
export async function getProducts() {
    const url = `${PRODUCTS}/getProducts`;
    console.log("[getProducts] fetching:", url);
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok)
        throw new Error(`GET failed: ${res.status}`);
    return res.json();
}
export async function createProduct(product) {
    const res = await fetch(`${PRODUCTS}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
    });
    if (!res.ok)
        throw new Error(`POST failed: ${res.status}`);
    return res.json();
}
export async function updateProduct(id, patch) {
    const res = await fetch(`${PRODUCTS}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
    });
    if (!res.ok)
        throw new Error(`PATCH failed: ${res.status}`);
    return res.json();
}
export async function deleteProduct(id) {
    const res = await fetch(`${PRODUCTS}/${id}`, { method: "DELETE" });
    if (!res.ok)
        throw new Error(`DELETE failed: ${res.status}`);
}
export async function hideProduct(id) {
    await fetch(`${PRODUCTS}${id}/hide`, {
        method: "PUT"
    });
}
export async function restoreProduct(id) {
    await fetch(`${PRODUCTS}/${id}/restore`, {
        method: "DELETE"
    });
}
