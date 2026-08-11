// Frontend Service สำหรับระบบร้านค้าและการชำระเงิน (Shop & Cart)

export async function getShopProducts() {
  const res = await fetch('/api/shop');
  if (!res.ok) throw new Error('Failed to fetch shop products');
  return res.json();
}

export async function generateQrPayment(payload) {
  const res = await fetch('/api/shop/qrpayment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
