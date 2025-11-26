import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const { products } = useContext(ProductContext);
  const navigate = useNavigate();

  const product = products.find(p => p.id === id);

  if (!product) return <p>Sản phẩm không tồn tại</p>;

  return (
    <div>
      <h1>{product.ten}</h1>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      <button onClick={() => navigate('/')}>Quay lại</button>
    </div>
  );
};

export default ProductDetailPage;
