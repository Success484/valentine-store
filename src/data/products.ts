export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Eternal Red Roses",
    price: 129.99,
    category: "Flowers",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=60",
    description: "A stunning arrangement of premium long-stemmed red roses, symbolizing deep passion and everlasting love. Hand-picked and preserved to last.",
    rating: 4.9,
    reviews: 128,
    inStock: true,
  },
  {
    id: 2,
    name: "Luxury Belgian Chocolates",
    price: 59.99,
    category: "Chocolates",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&auto=format&fit=crop&q=60",
    description: "An exquisite selection of handcrafted Belgian chocolates presented in a velvet heart-shaped box. A sweet indulgence for your sweetheart.",
    rating: 4.8,
    reviews: 85,
    inStock: true,
  },
  {
    id: 3,
    name: "Gold Heart Pendant Necklace",
    price: 249.99,
    category: "Gifts",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800&auto=format&fit=crop&q=60",
    description: "A delicate 18k gold heart pendant on a fine chain. A timeless piece of jewelry that whispers elegance and romance.",
    rating: 5.0,
    reviews: 42,
    inStock: true,
  },
  {
    id: 4,
    name: "Giant Teddy Bear",
    price: 89.99,
    category: "Teddy Bears",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&auto=format&fit=crop&q=60",
    description: "A life-sized, ultra-soft plush teddy bear ready for warm hugs. The perfect cuddly companion for Valentine's Day.",
    rating: 4.7,
    reviews: 210,
    inStock: true,
  },
  {
    id: 5,
    name: "Love Letter Card Set",
    price: 15.99,
    category: "Cards",
    image: "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?w=800&auto=format&fit=crop&q=60",
    description: "Premium handcrafted cards with gold foil details. Express your deepest feelings with these beautiful, blank-inside notes.",
    rating: 4.6,
    reviews: 56,
    inStock: true,
  },
  {
    id: 6,
    name: "Rose Scented Candle",
    price: 34.99,
    category: "Gifts",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e085810?w=800&auto=format&fit=crop&q=60",
    description: "Fill the room with the romantic aroma of fresh blooming roses. Made with natural soy wax for a clean, long-lasting burn.",
    rating: 4.8,
    reviews: 94,
    inStock: true,
  },
  {
    id: 7,
    name: "Champagne & Flutes Set",
    price: 189.99,
    category: "Gifts",
    image: "https://images.unsplash.com/photo-1598155523122-38423bb4d693?w=800&auto=format&fit=crop&q=60",
    description: "A bottle of premium champagne paired with two crystal flutes. Toast to your love in style.",
    rating: 4.9,
    reviews: 30,
    inStock: true,
  },
  {
    id: 8,
    name: "Pink Tulip Bouquet",
    price: 89.99,
    category: "Flowers",
    image: "https://images.unsplash.com/photo-1520923642038-b4259acecbd7?w=800&auto=format&fit=crop&q=60",
    description: "Fresh, vibrant pink tulips arranged in a glass vase. A cheerful and elegant alternative to traditional roses.",
    rating: 4.7,
    reviews: 67,
    inStock: true,
  },
];
