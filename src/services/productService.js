// Frontend Service สำหรับจัดการสินค้า (Product & Admin)

export async function getProducts() {
  const res = await fetch('/api/product');
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function createProduct(productData) {
  const res = await fetch('/api/product', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  return res.json();
}

export async function updateProduct(id, productData) {
  const res = await fetch(`/api/product/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`/api/product/${id}`, {
    method: 'DELETE',
  });
  return res.json();
}

export async function increaseProductStock(id) {
  const res = await fetch(`/api/product/${id}/add`, {
    method: 'PUT',
  });
  return res.json();
}

export async function decreaseProductStock(id) {
  const res = await fetch(`/api/product/${id}/remove`, {
    method: 'PUT',
  });
  return res.json();
}
