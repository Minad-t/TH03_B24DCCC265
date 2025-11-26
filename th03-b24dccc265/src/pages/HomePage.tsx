import React, { useContext, useState, useMemo } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductCard from '../components/ProductCard/ProductCard';
import type { Category } from '../types/Product';

const ITEMS_PER_PAGE = 6;

const HomePage: React.FC = () => {
  const { products, dispatch } = useContext(ProductContext);
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | ''>('');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [currentPage, setCurrentPage] = useState(1);

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    }
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => p.ten.toLowerCase().includes(searchText.toLowerCase()))
      .filter(p => (filterCategory ? p.danhMuc === filterCategory : true))
      .filter(p => (minPrice !== '' ? p.gia >= minPrice : true))
      .filter(p => (maxPrice !== '' ? p.gia <= maxPrice : true));
  }, [products, searchText, filterCategory, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Tìm sản phẩm..."
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
      />

      {/* Filter */}
      <select value={filterCategory} onChange={e => setFilterCategory(e.target.value as Category)}>
        <option value="">Tất cả danh mục</option>
        {['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'].map(cat => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <input
        type="number"
        placeholder="Min giá"
        value={minPrice}
        onChange={e => setMinPrice(e.target.value ? Number(e.target.value) : '')}
      />
      <input
        type="number"
        placeholder="Max giá"
        value={maxPrice}
        onChange={e => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
      />

      {/* Product List */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {currentProducts.map(product => (
          <ProductCard key={product.id} product={product} onDelete={handleDelete} />
        ))}
      </div>

      {/* Pagination */}
      <div style={{ marginTop: '1rem' }}>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
          Previous
        </button>
        <span>
          {' '}
          Trang {currentPage} / {totalPages}{' '}
        </span>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
          Next
        </button>
      </div>

      <p>Tổng số sản phẩm: {filteredProducts.length}</p>
    </div>
  );
};

export default HomePage;
