// Frontend Service สำหรับการอัปโหลดไฟล์รูปภาพ (File Upload)

export async function uploadImage(file, folderType = 'product') {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'folder-type': folderType,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error('Upload failed');
  }

  return res.json();
}
