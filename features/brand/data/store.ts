// Illustrative data for the brand store preview.
import { products, productNames } from "@/features/creator/data/store";

export const initialStoreProducts = products.map((product, index) => ({
  name: product.name,
  title: productNames[index],
  description: product.name,
  image: product.image,
  price: product.price,
  quantity: 1,
  discount: index === 0 ? 15 : 0,
  size: "",
  color: "",
}));

export const storeOverview = {
  period: "December 2026",
  range: "Last 30 days",
  revenue: "KSh 284,500",
  revenueChange: "24%",
  pendingOrders: 28,
  inTransit: 16,
};

export const storeMetrics = [
  {
    label: "Total products",
    value: "128",
    detail: "116 active · 12 drafts",
    badge: "+12%",
    icon: "products",
  },
  {
    label: "Total orders",
    value: "342",
    detail: "28 pending fulfillment",
    badge: "+18%",
    icon: "orders",
  },
  {
    label: "Available quantity",
    value: "1,284",
    detail: "Across all products",
    badge: "Low stock",
    icon: "quantity",
  },
  {
    label: "Total revenue",
    value: "KSh 284,500",
    detail: "Net sales this month",
    badge: "+24%",
    icon: "revenue",
  },
];

export const recentOrders = [
  {
    id: "#HC-1028",
    customer: "John Mwangi",
    amount: "KSh 4,500",
    status: "Pending",
    color: "bg-[var(--hype-amber)]/10 text-[var(--hype-amber)]",
  },
  {
    id: "#HC-1027",
    customer: "Mary Wanjiku",
    amount: "KSh 2,800",
    status: "Processing",
    color: "bg-[var(--hype-soft)] text-[var(--hype-pink2)]",
  },
  {
    id: "#HC-1026",
    customer: "Peter Otieno",
    amount: "KSh 6,200",
    status: "Completed",
    color: "bg-[var(--hype-green-soft)] text-[var(--hype-green)]",
  },
];

export const orderStages = [
  { name: "Pending" },
  { name: "Processing" },
  { name: "In Transit" },
  { name: "Delivered" },
];

export const initialStoreOrders = [
  {
    id: "#HC-1028",
    paymentReference: "PAY-001",
    customer: "John Mwangi",
    phone: "+254 700 000 001",
    amount: "KSh 4,500",
    paymentMethod: "M-Pesa",
    stage: 0,
    address: "Westlands, Nairobi",
    courier: "Not assigned",
    tracking: "Not available",
    delivery: "Not scheduled",
  },
  {
    id: "#HC-1027",
    paymentReference: "PAY-002",
    customer: "Mary Wanjiku",
    phone: "+254 700 000 002",
    amount: "KSh 2,800",
    paymentMethod: "M-Pesa",
    stage: 1,
    address: "Kilimani, Nairobi",
    courier: "Not assigned",
    tracking: "Not available",
    delivery: "Not scheduled",
  },
  {
    id: "#HC-1025",
    paymentReference: "PAY-004",
    customer: "Amina Otieno",
    phone: "+254 700 000 004",
    amount: "KSh 3,600",
    paymentMethod: "M-Pesa",
    stage: 2,
    address: "Karen, Nairobi",
    courier: "Sample courier",
    tracking: "SAMPLE-1025",
    delivery: "12 Dec 2026",
  },
  {
    id: "#HC-1026",
    paymentReference: "PAY-003",
    customer: "Peter Otieno",
    phone: "+254 700 000 003",
    amount: "KSh 6,200",
    paymentMethod: "M-Pesa",
    stage: 3,
    address: "Nyali, Mombasa",
    courier: "Sample courier",
    tracking: "SAMPLE-1026",
    delivery: "8 Dec 2026",
  },
];

const weights = [
  14, 17, 15, 19, 18, 22, 20, 24, 21, 26, 23, 27, 25, 29, 26, 30, 28, 33, 30,
  34, 32, 37, 35, 39, 36, 41, 39, 43, 41, 46,
];
const totalWeight = weights.reduce((sum, value) => sum + value, 0);
const amounts = weights.map((value) =>
  Math.floor((284500 * value) / totalWeight),
);
amounts[amounts.length - 1] +=
  284500 - amounts.reduce((sum, value) => sum + value, 0);
export const dailyStoreSales = amounts.map((sales, index) => ({
  name: index < 21 ? `Nov ${index + 10}` : `Dec ${index - 20}`,
  sales,
}));

export const campaignOrders = [
  { name: "Move Together", value: 18, color: "#e91e63" },
  { name: "Everyday Outdoors", value: 15, color: "#8b82c5" },
  { name: "Recovery Rituals", value: 9, color: "#f5ab5c" },
];

