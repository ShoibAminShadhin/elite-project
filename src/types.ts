export interface ProductVariant {
  id: string;
  name: string; // e.g., "256GB / Natural Titanium"
  storage?: string;
  color?: string;
  colorHex?: string;
  price: number; // in BDT ৳
  originalPrice?: number;
  inStock: boolean;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'smartphones' | 'laptops' | 'wearables' | 'audio' | 'gaming' | 'accessories';
  categoryLabel: string;
  price: number; // base price in BDT
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  thumbnail: string;
  isFlashDeal?: boolean;
  flashDealDiscount?: number;
  isNewArrival?: boolean;
  isTrending?: boolean;
  warrantyType: 'Official Warranty' | 'International Warranty' | 'Dazzle Replacement Warranty';
  shortDescription: string;
  fullDescription: string;
  variants: ProductVariant[];
  specs: TechnicalSpec[];
  stockCount: number;
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  cityDivision: string;
  district: string;
  createdAt?: string;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  cityDivision: string;
  district: string;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  brand: string;
  variantName: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string; // Order Tracking ID e.g., ET-982341
  createdAt: string;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: 'bkash' | 'nagad' | 'cod' | 'card';
  paymentStatus: 'Pending' | 'Paid' | 'Cash on Delivery';
  orderStatus: 'Order Placed' | 'Processing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  trackingHistory: {
    title: string;
    description: string;
    timestamp: string;
    completed: boolean;
  }[];
}

export interface FilterState {
  category: string;
  brand: string;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  warrantyType: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'discount';
  onlyFlashDeals: boolean;
  onlyInStock: boolean;
}
