import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductForm from '../components/ProductForm/ProductForm';
import { useNavigate } from 'react-router-dom';

const AddProductPage: React.FC = () => {
  const { dispatch } = useContext(ProductContext);
  const navigate = useNavigate();

  const handleAdd = (product: any) => {
    dispatch({ type: 'ADD_PRODUCT', payload: product });
    navigate('/');
  };

  return (
    <div>
      <h1>Thêm sản phẩm mới</h1>
      <ProductForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddProductPage;
