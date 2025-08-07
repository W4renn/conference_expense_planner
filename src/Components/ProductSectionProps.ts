export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imgURL?: string;
  quantity: number;
}

export interface ProductSectionProps {
  products: Product[];
  onAdd: (id: number) => void;
  onMinus: (id: number) => void;
}
