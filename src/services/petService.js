// Frontend Service สำหรับการซื้อขายสัตว์เลี้ยง (Pet Sales)

export function mapTypeToFolder(type) {
  switch (type) {
    case 'แมว': return 'cat';
    case 'สุนัข': return 'dog';
    case 'นก': return 'bird';
    default: return 'else';
  }
}

export async function getAllPets() {
  const res = await fetch('/api/pets');
  if (!res.ok) throw new Error('Failed to fetch pets');
  const data = await res.json();
  return data.map((pet) => ({
    id: pet.id,
    owner_name: pet.owner_name,
    name: pet.pet_name,
    type: pet.type,
    breed: pet.breed,
    gender: pet.gender,
    age: pet.age,
    sales: pet.sales,
    tel: pet.tel,
    description: pet.description,
    image_urlmain: pet.image_urlmain
      ? `/upload/petsales/${mapTypeToFolder(pet.type)}/${pet.image_urlmain}`
      : '/upload/noimg.png',
  }));
}

export async function getPetDetails(id) {
  const res = await fetch(`/api/pets/petsales/${id}`);
  if (!res.ok) throw new Error('Failed to fetch pet details');
  return res.json();
}

export async function createPetSale(formData) {
  const res = await fetch('/api/pets/createpetsales', {
    method: 'POST',
    body: formData,
  });
  return res.json();
}

export async function getMyPetSales(userId) {
  const res = await fetch(`/api/pets/mypetsales?user_id=${userId}`);
  if (!res.ok) throw new Error('Failed to fetch my pets');
  return res.json();
}

export async function getPetSaleById(id) {
  const res = await fetch(`/api/pets/mypetsales/getpetsales?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch pet sale info');
  return res.json();
}

export async function updatePetSale(formData) {
  const res = await fetch('/api/pets/mypetsales/updatepetsales', {
    method: 'POST',
    body: formData,
  });
  return res.json();
}

export async function deletePetSale(id) {
  const res = await fetch(`/api/pets/mypetsales/delete?id=${id}`, {
    method: 'DELETE',
  });
  return res.json();
}
