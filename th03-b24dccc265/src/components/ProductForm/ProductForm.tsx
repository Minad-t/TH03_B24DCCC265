import React, { useState } from 'react';
import type { Product, Category } from '../../types/Product';
import {
  validateName,
  validatePrice,
  validateQuantity,
  validateCategory,
} from '../../utils/validators';
import styles from './ProductForm.module.css';

type Props = {
  initialProduct?: Product;
  onSubmit: (product: Product) => void;
};

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const ProductForm: React.FC<Props> = ({ initialProduct, onSubmit }) => {
  const [ten, setTen] = useState(initialProduct?.ten || '');
  const [danhMuc, setDanhMuc] = useState<Category | ''>(initialProduct?.danhMuc || '');
  const [gia, setGia] = useState(initialProduct?.gia || 0);
  const [soLuong, setSoLuong] = useState(initialProduct?.soLuong || 0);
  const [moTa, setMoTa] = useState(initialProduct?.moTa || '');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [key: string]: string } = {
      ten: validateName(ten),
      danhMuc: validateCategory(danhMuc),
      gia: validatePrice(gia),
      soLuong: validateQuantity(soLuong),
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(msg => msg);
    if (hasError) return;

    onSubmit({
      id: initialProduct?.id || Date.now().toString(),
      ten,
      danhMuc: danhMuc as Category,
      gia,
      soLuong,
      moTa,
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div>
        <label>Tên sản phẩm:</label>
        <input value={ten} onChange={e => setTen(e.target.value)} />
        {errors.ten && <span className={styles.error}>{errors.ten}</span>}
      </div>

      <div>
        <label>Danh mục:</label>
        <select value={danhMuc} onChange={e => setDanhMuc(e.target.value as Category)}>
          <option value="">--Chọn danh mục--</option>
          {categories.map(c => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.danhMuc && <span className={styles.error}>{errors.danhMuc}</span>}
      </div>

      <div>
        <label>Giá:</label>
        <input
          type="number"
          value={gia}
          onChange={e => setGia(Number(e.target.value))}
        />
        {errors.gia && <span className={styles.error}>{errors.gia}</span>}
      </div>

      <div>
        <label>Số lượng:</label>
        <input
          type="number"
          value={soLuong}
          onChange={e => setSoLuong(Number(e.target.value))}
        />
        {errors.soLuong && <span className={styles.error}>{errors.soLuong}</span>}
      </div>

      <div>
        <label>Mô tả:</label>
        <textarea value={moTa} onChange={e => setMoTa(e.target.value)} />
      </div>

      <button type="submit">{initialProduct ? 'Cập nhật' : 'Thêm sản phẩm'}</button>
    </form>
  );
};

export default ProductForm;
