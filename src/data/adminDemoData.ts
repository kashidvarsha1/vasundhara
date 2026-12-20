
import { products } from "@/data/products";
import type { Product } from "@/data/products";

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type DemoOrderItem = {
  product_id: string;
  product_name: string;
  sku: string;
  category: string;
  image: string;
  quantity: number;
  unit_price: number;
  selected_variant?: string;
};

export type DemoShippingAddress = {
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
};

export type DemoTimelineEvent = {
  id: string;
  status: OrderStatus;
  note: string;
  created_at: string;
};

export type DemoOrder = {
  id: string;
  order_number: string;
  customer_name: string;
  email: string;
  phone: string;
  total_amount: number;
  order_status: OrderStatus;
  created_at: string;
  order_items: DemoOrderItem[];

  payment_method: "COD" | "Online";
  payment_status: "Pending" | "Paid" | "Refunded" | "Failed";

  shipping_address: DemoShippingAddress;
  tracking_number: string;
  timeline: DemoTimelineEvent[];
};

export function createDemoProducts(): Product[] {
  return products.map((product) => ({ ...product }));
}

// Unique SKU mapping for portfolio demo products.
const productSkus: Record<string, string> = {
  "Royal Banarasi Silk": "VAS-BAN-001",
  "Paithani Heritage": "VAS-PAI-002",
  "Soft Bloom Organza": "VAS-ORG-003",
  "Earth & Elegance": "VAS-HAN-004",
};

// Create a product snapshot when an order is placed.
// Later product edits will not change existing order details.
function createOrderItem(
  productName: string,
  quantity: number,
  selectedVariant?: string
): DemoOrderItem {
  const product = products.find(
    (item) => item.name === productName
  );

  if (!product) {
    throw new Error(`Demo product not found: ${productName}`);
  }

  return {
    product_id: product.id,
    product_name: product.name,
    sku: productSkus[product.name] ?? `VAS-${product.id}`,
    category: product.categoryName,
    image: product.image,
    quantity,
    unit_price: product.price,
    ...(selectedVariant
      ? { selected_variant: selectedVariant }
      : {}),
  };
}

function createAddress(
  fullName: string,
  phone: string,
  addressLine: string,
  city: string,
  state: string,
  pincode: string
): DemoShippingAddress {
  return {
    full_name: fullName,
    phone,
    address_line: addressLine,
    city,
    state,
    pincode,
    country: "India",
  };
}

// A starting event is included for each sample order.
// Further status changes can append new events in AdminDemoContext.
function createInitialTimeline(
  orderId: string,
  status: OrderStatus,
  createdAt: string
): DemoTimelineEvent[] {
  return [
    {
      id: `${orderId}-event-1`,
      status,
      note: `Order placed successfully. Current demo status: ${status}.`,
      created_at: createdAt,
    },
  ];
}

// All customer and order details below are fictional portfolio-demo data.
export function createDemoOrders(): DemoOrder[] {
  const orders: DemoOrder[] = [
    {
      id: "demo-order-1001",
      order_number: "VS-2026-1001",
      customer_name: "Ananya Deshmukh",
      email: "ananya@example.com",
      phone: "+91 90000 10001",
      total_amount: 8990,
      order_status: "Delivered",
      created_at: "2026-12-03T10:30:00.000Z",
      order_items: [
        createOrderItem("Royal Banarasi Silk", 1),
      ],
      payment_method: "COD",
      payment_status: "Paid",
      shipping_address: createAddress(
        "Ananya Deshmukh",
        "+91 90000 10001",
        "12, Shivaji Nagar",
        "Pune",
        "Maharashtra",
        "411005"
      ),
      tracking_number: "VASDEL1001001",
      timeline: createInitialTimeline(
        "demo-order-1001",
        "Delivered",
        "2026-12-03T10:30:00.000Z"
      ),
    },
    {
      id: "demo-order-1002",
      order_number: "VS-2026-1002",
      customer_name: "Priya Kulkarni",
      email: "priya@example.com",
      phone: "+91 90000 10002",
      total_amount: 12500,
      order_status: "Shipped",
      created_at: "2026-12-05T09:15:00.000Z",
      order_items: [
        createOrderItem("Paithani Heritage", 1, "Royal Purple"),
      ],
      payment_method: "Online",
      payment_status: "Paid",
      shipping_address: createAddress(
        "Priya Kulkarni",
        "+91 90000 10002",
        "24, FC Road",
        "Pune",
        "Maharashtra",
        "411004"
      ),
      tracking_number: "VASTRK1001002",
      timeline: createInitialTimeline(
        "demo-order-1002",
        "Shipped",
        "2026-12-05T09:15:00.000Z"
      ),
    },
    {
      id: "demo-order-1003",
      order_number: "VS-2026-1003",
      customer_name: "Meera Joshi",
      email: "meera@example.com",
      phone: "+91 90000 10003",
      total_amount: 5490,
      order_status: "Processing",
      created_at: "2026-12-07T12:45:00.000Z",
      order_items: [
        createOrderItem("Soft Bloom Organza", 1),
      ],
      payment_method: "Online",
      payment_status: "Paid",
      shipping_address: createAddress(
        "Meera Joshi",
        "+91 90000 10003",
        "8, Prabhat Road",
        "Kolhapur",
        "Maharashtra",
        "416001"
      ),
      tracking_number: "",
      timeline: createInitialTimeline(
        "demo-order-1003",
        "Processing",
        "2026-12-07T12:45:00.000Z"
      ),
    },
    {
      id: "demo-order-1004",
      order_number: "VS-2026-1004",
      customer_name: "Ananya Deshmukh",
      email: "ananya@example.com",
      phone: "+91 90000 10001",
      total_amount: 4290,
      order_status: "Pending",
      created_at: "2026-12-09T14:20:00.000Z",
      order_items: [
        createOrderItem("Earth & Elegance", 1),
      ],
      payment_method: "COD",
      payment_status: "Pending",
      shipping_address: createAddress(
        "Ananya Deshmukh",
        "+91 90000 10001",
        "12, Shivaji Nagar",
        "Pune",
        "Maharashtra",
        "411005"
      ),
      tracking_number: "",
      timeline: createInitialTimeline(
        "demo-order-1004",
        "Pending",
        "2026-12-09T14:20:00.000Z"
      ),
    },
    {
      id: "demo-order-1005",
      order_number: "VS-2026-1005",
      customer_name: "Riya Patil",
      email: "riya@example.com",
      phone: "+91 90000 10004",
      total_amount: 8990,
      order_status: "Delivered",
      created_at: "2026-12-11T08:40:00.000Z",
      order_items: [
        createOrderItem("Royal Banarasi Silk", 1),
      ],
      payment_method: "Online",
      payment_status: "Paid",
      shipping_address: createAddress(
        "Riya Patil",
        "+91 90000 10004",
        "15, Market Road",
        "Satara",
        "Maharashtra",
        "415001"
      ),
      tracking_number: "VASDEL1001005",
      timeline: createInitialTimeline(
        "demo-order-1005",
        "Delivered",
        "2026-12-11T08:40:00.000Z"
      ),
    },
    {
      id: "demo-order-1006",
      order_number: "VS-2026-1006",
      customer_name: "Sneha Shah",
      email: "sneha@example.com",
      phone: "+91 90000 10005",
      total_amount: 5490,
      order_status: "Cancelled",
      created_at: "2026-12-13T11:10:00.000Z",
      order_items: [
        createOrderItem("Soft Bloom Organza", 1),
      ],
      payment_method: "Online",
      payment_status: "Refunded",
      shipping_address: createAddress(
        "Sneha Shah",
        "+91 90000 10005",
        "21, Civil Lines",
        "Nashik",
        "Maharashtra",
        "422001"
      ),
      tracking_number: "",
      timeline: createInitialTimeline(
        "demo-order-1006",
        "Cancelled",
        "2026-12-13T11:10:00.000Z"
      ),
    },
    {
      id: "demo-order-1007",
      order_number: "VS-2026-1007",
      customer_name: "Aditi More",
      email: "aditi@example.com",
      phone: "+91 90000 10006",
      total_amount: 12500,
      order_status: "Pending",
      created_at: "2026-12-15T16:00:00.000Z",
      order_items: [
        createOrderItem("Paithani Heritage", 1, "Royal Purple"),
      ],
      payment_method: "COD",
      payment_status: "Pending",
      shipping_address: createAddress(
        "Aditi More",
        "+91 90000 10006",
        "7, Station Road",
        "Sangli",
        "Maharashtra",
        "416416"
      ),
      tracking_number: "",
      timeline: createInitialTimeline(
        "demo-order-1007",
        "Pending",
        "2026-12-15T16:00:00.000Z"
      ),
    },
    {
      id: "demo-order-1008",
      order_number: "VS-2026-1008",
      customer_name: "Priya Kulkarni",
      email: "priya@example.com",
      phone: "+91 90000 10002",
      total_amount: 4290,
      order_status: "Processing",
      created_at: "2026-12-17T13:25:00.000Z",
      order_items: [
        createOrderItem("Earth & Elegance", 1),
      ],
      payment_method: "Online",
      payment_status: "Paid",
      shipping_address: createAddress(
        "Priya Kulkarni",
        "+91 90000 10002",
        "24, FC Road",
        "Pune",
        "Maharashtra",
        "411004"
      ),
      tracking_number: "",
      timeline: createInitialTimeline(
        "demo-order-1008",
        "Processing",
        "2026-12-17T13:25:00.000Z"
      ),
    },
  ];

  return orders;
}
