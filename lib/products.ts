export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  specs: string[];
  stock: number;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 14,
    name: "REMAX GaN Charger 67W (C+C+A)",
    brand: "REMAX",
    category: "Chargers",
    price: 17,
    image: "/14.png",
    specs: ["C + C + A ports", "PD 67W charging", "GaN Fast Charging", "Does not damage the phone"],
    stock: 45,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 15,
    name: "POPCU Power Bank 10000mAh",
    brand: "POPCU",
    category: "Power Banks",
    price: 19,
    image: "/15.png",
    specs: ["Power Bank", "Capacity 10000 mAh", "2 built-in cables", "Type C PD22.5W", "iPhone cable"],
    stock: 30,
    rating: 4.7,
    reviews: 89,
  },
  {
    id: 16,
    name: "REMAX Power Bank 10000mAh",
    brand: "REMAX",
    category: "Power Banks",
    price: 19,
    image: "/16.png",
    specs: ["Power Bank", "Capacity 10000 mAh", "Built-in retractable cable", "Type C PD22.5W", "iPhone cable"],
    stock: 60,
    rating: 4.9,
    reviews: 201,
  },
  {
    id: 17,
    name: "REMAX Charger + Cable Set 65W",
    brand: "REMAX",
    category: "Chargers",
    price: 18,
    image: "/17.png",
    specs: ["Charger and cable set", "Plug output PD 60W", "Cable output 65W"],
    stock: 75,
    rating: 4.6,
    reviews: 156,
  },
  {
    id: 19,
    name: "REMAX Power Bank 5000mAh",
    brand: "REMAX",
    category: "Power Banks",
    price: 17,
    image: "/19.png",
    specs: ["Power Bank", "Capacity 5000 mAh", "Built-in retractable cable", "Type C PD20W", "iPhone cable"],
    stock: 40,
    rating: 4.5,
    reviews: 78,
  },
  {
    id: 21,
    name: "POPCU Wireless Earbuds Bluetooth 5.4",
    brand: "POPCU",
    category: "Earbuds",
    price: 14,
    image: "/21.png",
    specs: ["Wireless Earbuds", "Bluetooth 5.4", "Battery life 60H"],
    stock: 25,
    rating: 4.8,
    reviews: 63,
  },
  {
    id: 22,
    name: "REMAX Wireless Earbuds Bluetooth 5.4",
    brand: "REMAX",
    category: "Earbuds",
    price: 18,
    image: "/22.png",
    specs: ["Wireless Earbuds", "Bluetooth 5.4", "Noise Cancellation", "LCD display case", "Battery life 60H"],
    stock: 50,
    rating: 4.7,
    reviews: 112,
  },
  {
    id: 23,
    name: "POPCU Cable C to Lightning 30W 1M",
    brand: "POPCU",
    category: "Cables",
    price: 6.5,
    image: "/23.png",
    specs: ["C - Lightning (iPhone)", "Charging power 30W", "Length 1M"],
    stock: 90,
    rating: 4.6,
    reviews: 187,
  },
  {
    id: 24,
    name: "POPCU Cable C to C 100W 1M",
    brand: "POPCU",
    category: "Cables",
    price: 6.5,
    image: "/24.png",
    specs: ["C - C", "Charging power 100W", "Length 1M"],
    stock: 65,
    rating: 4.5,
    reviews: 94,
  },
  {
    id: 25,
    name: "POPCU Cable C to Lightning 30W 2M",
    brand: "POPCU",
    category: "Cables",
    price: 7.5,
    image: "/25.png",
    specs: ["C - Lightning (iPhone)", "Charging power 30W", "Length 2M"],
    stock: 120,
    rating: 4.4,
    reviews: 68,
  },
  {
    id: 26,
    name: "POPCU Cable C to C 100W 2M",
    brand: "POPCU",
    category: "Cables",
    price: 7.5,
    image: "/26.png",
    specs: ["C - C", "Charging power 100W", "Length 2M"],
    stock: 80,
    rating: 4.6,
    reviews: 55,
  },
  {
    id: 27,
    name: "POPCU Cable C to C 100W 1.2M LED Display",
    brand: "POPCU",
    category: "Cables",
    price: 9.5,
    image: "/27.png",
    specs: ["C - C", "Charging power 100W", "Length 1.2M", "LED Display showing wattage"],
    stock: 60,
    rating: 4.8,
    reviews: 42,
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id);
}

export const categories = ["All", ...new Set(products.map(p => p.category))];
