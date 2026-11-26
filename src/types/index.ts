export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: CategoryId;
  brandId: string;
  brandName: string;
  regularPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  unit: string;
  inStock: boolean;
  stockCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isDailyDeal?: boolean;
  description: string;
  specifications: Record<string, string>;
  origin?: string;
  storageInstructions?: string;
}

export type CategoryId = 
  | 'grocery'
  | 'fruits'
  | 'vegetables'
  | 'dairy'
  | 'snacks'
  | 'beverages'
  | 'household';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  tagline: string;
  shortDesc: string;
  image: string;
  bannerImage: string;
  colorScheme: {
    badge: string;
    bgAccent: string;
    border: string;
    highlight: string;
  };
  subcategories: string[];
}

export interface BrandInfo {
  id: string;
  name: string;
  categoryId: CategoryId;
  logo: string;
  bannerImage: string;
  shortIntro: string;
  origin: string;
  verifiedSupplier: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}
