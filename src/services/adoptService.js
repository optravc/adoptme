// Frontend Service สำหรับการรับเลี้ยงสัตว์ (Pet Adoption)
import { mapTypeToFolder } from './petService';

export async function getAllAdopts() {
  const res = await fetch('/api/adopt');
  if (!res.ok) throw new Error('Failed to fetch adopt pets');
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
      ? `/upload/petadopt/${mapTypeToFolder(pet.type)}/${pet.image_urlmain}`
      : '/upload/noimg.png',
  }));
}

export async function getAdoptDetails(id) {
  const res = await fetch(`/api/adopt/adoptdetails/${id}`);
  if (!res.ok) throw new Error('Failed to fetch adopt details');
  return res.json();
}

export async function createAdoptPet(formData) {
  const res = await fetch('/api/adopt/createpetadopt', {
    method: 'POST',
    body: formData,
  });
  return res.json();
}

export async function getMyAdoptPets(userId) {
  const res = await fetch(`/api/adopt/mypetadopt?user_id=${userId}`);
  if (!res.ok) throw new Error('Failed to fetch my adopt pets');
  return res.json();
}

export async function getAdoptPetById(id) {
  const res = await fetch(`/api/adopt/mypetadopt/getpetadopt?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch adopt pet info');
  return res.json();
}

export async function updateAdoptPet(formData) {
  const res = await fetch('/api/adopt/mypetadopt/updatepetadopt', {
    method: 'POST',
    body: formData,
  });
  return res.json();
}

export async function deleteAdoptPet(id) {
  const res = await fetch(`/api/adopt/mypetadopt/delete?id=${id}`, {
    method: 'DELETE',
  });
  return res.json();
}
