// Frontend Service สำหรับจัดการข้อมูลผู้ใช้และโปรไฟล์ (Profile)

export async function updateAccount(payload) {
  const res = await fetch('/api/profile/updateaccounts', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to update account');
  return res.json();
}
