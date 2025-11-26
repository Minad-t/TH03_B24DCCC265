import React from 'react';
import type { Product } from '../../types/Product';
import { useNavigate } from 'react-router-dom';
import styles from './ProductCard.module.css';

type Props = {
  product: Product;
  onDelete: (id: string) => void;
};

const ProductCard: React.FC<Props> = ({ product, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <div>
        <button onClick={() => navigate(`/products/${product.id}`)}>Chi tiết</button>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Edit</button>
        <button onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  );
};

export default ProductCard;
