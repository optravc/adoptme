// /pages/admin/page.js
'use client';
import Productcard from '@/components/Admin/Productcard';
import AddProductForm from '@/components/Admin/AddProducform';
import {  Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import styles from './admin.module.css';

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  increaseProductStock,
  decreaseProductStock,
} from '@/services/productService';

export default function AdminPage() {
  const [products, setProducts] = useState([]);

  // โหลดข้อมูลสินค้า
  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      alert('โหลดข้อมูลสินค้าไม่สำเร็จ');
    }
  };

  // ฟังก์ชันเพิ่มสินค้าใหม่
  const handleAddProduct = async (newProduct) => {
    await createProduct(newProduct);
    loadProducts();
  };

  // ฟังก์ชันลบสินค้า
  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  // ฟังก์ชันเพิ่มสต็อกสินค้า
  const handleAddStock = async (id) => {
    await increaseProductStock(id);
    loadProducts();
  };

  // ฟังก์ชันลดสต็อกสินค้า
  const handleRemoveStock = async (id) => {
    await decreaseProductStock(id);
    loadProducts();
  };

  // ฟังก์ชันแก้ไขสินค้า
  const handleEditProduct = async (editedProduct) => {
    await updateProduct(editedProduct.id, editedProduct);
    loadProducts();
  };

  // โหลดข้อมูลสินค้าทุกครั้งเมื่อหน้าเพจโหลด
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className={styles.adminContainer}>
      <div className={styles.formSection}>
        <Typography variant="h4" sx={{ mb: 3 }}>🛠️ จัดการสินค้า (Admin)</Typography>
        <AddProductForm onAdd={handleAddProduct} />  {/* ฟอร์มสำหรับเพิ่มสินค้าใหม่ */}
      </div>

      <div className={styles.productList}>
        {/* แสดงรายการสินค้า */}
        {products.map((item) => (
          <Productcard
            key={item.id}
            product={item}
            isAdmin={true}  // กำหนดว่าเป็น admin
            onAddStock={handleAddStock}
            onRemoveStock={handleRemoveStock}
            onDelete={handleDelete}
            onEdit={handleEditProduct}  // ฟังก์ชันสำหรับแก้ไขสินค้า
          />
        ))}
      </div>
    </div>
  );
}
