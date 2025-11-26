import { createContext, useReducer, type ReactNode, type Dispatch } from 'react';
import type { Product } from '../types/Product';
import { productReducer, type Action } from './productReducer';
import { initialProducts } from '../data/initialProducts';

type ProductContextType = {
  products: Product[];
  dispatch: Dispatch<Action>;
};

export const ProductContext = createContext<ProductContextType>({
  products: [],
  dispatch: () => null,
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  return (
    <ProductContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
