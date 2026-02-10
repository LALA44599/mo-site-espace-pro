
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  brandLogo: string;
  description: string;
  absolute: string;
  gtin: string;
  price?: number;
  stock?: number;
  stockStatus?: 'in-stock' | 'low-stock' | 'delay' | 'not-stocked';
  productType?: string; // Type de produit (ex: "Hydraulique à engrenages", "À piston", etc.)
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Quote {
  id: string;
  date: string;
  amount: number;
  status: 'VALIDE' | 'EN ATTENTE' | 'EXPIRÉ' | 'TRANSFORMÉ';
  type: 'WEB' | 'IFS';
  itemsCount: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
