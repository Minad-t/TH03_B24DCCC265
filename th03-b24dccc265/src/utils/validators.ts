export const validateName = (name: string) =>
  name.trim().length >= 3 ? '' : 'Tên sản phẩm phải từ 3 ký tự trở lên';

export const validatePrice = (price: number) =>
  price > 0 ? '' : 'Giá phải là số dương';

export const validateQuantity = (qty: number) =>
  Number.isInteger(qty) && qty > 0 ? '' : 'Số lượng phải là số nguyên dương';

export const validateCategory = (category: string) =>
  category ? '' : 'Vui lòng chọn danh mục';
