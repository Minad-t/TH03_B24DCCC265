import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import ProductForm from '../components/ProductForm/ProductForm';

const EditProductPage: React.FC = () => {
  const { id } = useParams();
  const { products, dispatch } = useContext(ProductContext);
  const navigate = useNavigate();

  const product = products.find(p => p.id === id);

  if (!product) return <p>Sản phẩm không tồn tại</p>;

  const handleUpdate = (updatedProduct: any) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct });
    navigate('/');
  };

  return (
    <div>
      <h1>Chỉnh sửa sản phẩm</h1>
      <ProductForm initialProduct={product} onSubmit={handleUpdate} />
    </div>
  );
};

export default EditProductPage;
