export interface Product {
    _id?: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    category: string;
    gender: 'Men' | 'Women' | 'Unisex' | 'Kids';
    imageUrl: string;
    stock: number;
    featured: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface ProductsResponse {
    products: Product[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
}

export const CATEGORIES = [
    'Shoes',
    'Bag',
    'Cap',
    'Dress',
    'Watch',
    'Belts',
    'Sunglasses',
    'Fancy',
    'Perfume',
    'Kids',
] as const;

export const GENDERS = ['Men', 'Women', 'Unisex', 'Kids'] as const;

export type Category = typeof CATEGORIES[number];
export type Gender = typeof GENDERS[number];
