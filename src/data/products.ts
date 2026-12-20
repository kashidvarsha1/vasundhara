
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  price: number;
  stock: number;
  lowStockThreshold: number;
  image: string;
  description: string;
  fabric: string;
  care: string;
  isActive: boolean;
};

export const products: Product[] = [
  {
    id: "demo-1",
    slug: "royal-banarasi-silk",
    name: "Royal Banarasi Silk",
    category: "banarasi",
    categoryName: "BANARASI",
    price: 8990,
    stock: 10,
    lowStockThreshold: 5,
    image:
      "https://keyasethexclusive.com/cdn/shop/files/RKS_9884_800x_56e6e025-1b0d-4c31-9eb8-bc59aa499038_800x.webp?v=1766238549",
    description:
      "A timeless Banarasi-inspired saree for celebrations and special occasions.",
    fabric: "Silk — sample product information",
    care: "Dry clean recommended — sample care information.",
    isActive: true,
  },
  {
    id: "demo-2",
    slug: "paithani-heritage",
    name: "Paithani Heritage",
    category: "paithani",
    categoryName: "PAITHANI",
    price: 12500,
    stock: 5,
    lowStockThreshold: 5,
    image:
      "https://mokshaaworld.com/cdn/shop/files/I99A5094.jpg?v=1766169746&width=4154",
    description:
      "A celebration of traditional Maharashtrian-inspired elegance.",
    fabric: "Silk — sample product information",
    care: "Dry clean recommended — sample care information.",
    isActive: true,
  },
  {
    id: "demo-3",
    slug: "soft-bloom-organza",
    name: "Soft Bloom Organza",
    category: "organza",
    categoryName: "ORGANZA",
    price: 5490,
    stock: 1,
    lowStockThreshold: 5,
    image:
      "https://cdn.shopify.com/s/files/1/0682/3755/8034/files/3._Organza_Sarees_480x480.webp?v=1734778794",
    description:
      "A delicate organza-inspired drape for graceful everyday and festive styling.",
    fabric: "Organza — sample product information",
    care: "Handle gently. Follow the garment label — sample care information.",
    isActive: true,
  },
  {
    id: "demo-4",
    slug: "earth-and-elegance",
    name: "Earth & Elegance",
    category: "handloom",
    categoryName: "HANDLOOM",
    price: 4290,
    stock: 0,
    lowStockThreshold: 5,
    image:
      "https://img.perniaspopupshop.com/catalog/product/s/h/SHST122303_1.jpg?impolicy=detailimageprod",
    description:
      "A handloom-inspired saree celebrating understated traditional style.",
    fabric: "Handloom — sample product information",
    care: "Follow the garment label — sample care information.",
    isActive: true,
  },
];
