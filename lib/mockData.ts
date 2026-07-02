import type { Customer } from "./types";

export const customers: Customer[] = [
  {
    id: "cus_1001",
    name: "Maya Chen",
    email: "maya.chen@example.com",
    tier: "VIP",
    riskLevel: "low",
    lifetimeValue: 2840,
    orders: [
      {
        id: "ORD-9011",
        item: "TrailPro Running Shoes",
        category: "Apparel",
        purchaseDate: "2026-06-11",
        deliveredDate: "2026-06-14",
        price: 129,
        status: "delivered",
        condition: "new",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1002",
    name: "Jordan Ellis",
    email: "jordan.ellis@example.com",
    tier: "Standard",
    riskLevel: "medium",
    lifetimeValue: 420,
    orders: [
      {
        id: "ORD-9012",
        item: "Noise Canceling Earbuds",
        category: "Electronics",
        purchaseDate: "2026-05-05",
        deliveredDate: "2026-05-08",
        price: 89,
        status: "delivered",
        condition: "opened",
        priorRefunds: 1
      }
    ]
  },
  {
    id: "cus_1003",
    name: "Priya Raman",
    email: "priya.raman@example.com",
    tier: "Plus",
    riskLevel: "low",
    lifetimeValue: 1130,
    orders: [
      {
        id: "ORD-9013",
        item: "Ceramic Dinner Set",
        category: "Home",
        purchaseDate: "2026-06-02",
        deliveredDate: "2026-06-07",
        price: 74,
        status: "delivered",
        condition: "damaged",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1004",
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    tier: "Standard",
    riskLevel: "high",
    lifetimeValue: 210,
    orders: [
      {
        id: "ORD-9014",
        item: "Limited Drop Hoodie",
        category: "Apparel",
        purchaseDate: "2026-05-24",
        deliveredDate: "2026-05-28",
        price: 96,
        status: "delivered",
        condition: "used",
        priorRefunds: 4,
        flaggedForAbuse: true
      }
    ]
  },
  {
    id: "cus_1005",
    name: "Sam Rivera",
    email: "sam.rivera@example.com",
    tier: "Plus",
    riskLevel: "medium",
    lifetimeValue: 760,
    orders: [
      {
        id: "ORD-9015",
        item: "Skincare Discovery Kit",
        category: "Beauty",
        purchaseDate: "2026-06-16",
        deliveredDate: "2026-06-18",
        price: 48,
        status: "delivered",
        condition: "opened",
        priorRefunds: 1
      }
    ]
  },
  {
    id: "cus_1006",
    name: "Nora Patel",
    email: "nora.patel@example.com",
    tier: "VIP",
    riskLevel: "low",
    lifetimeValue: 3290,
    orders: [
      {
        id: "ORD-9016",
        item: "Smart Garden Hub",
        category: "Electronics",
        purchaseDate: "2026-06-20",
        deliveredDate: "2026-06-23",
        price: 149,
        status: "delivered",
        condition: "opened",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1007",
    name: "Ben Okafor",
    email: "ben.okafor@example.com",
    tier: "Standard",
    riskLevel: "low",
    lifetimeValue: 380,
    orders: [
      {
        id: "ORD-9017",
        item: "Online Photography Course",
        category: "Digital",
        purchaseDate: "2026-06-25",
        deliveredDate: "2026-06-25",
        price: 59,
        status: "delivered",
        condition: "digital_delivered",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1008",
    name: "Lena Brooks",
    email: "lena.brooks@example.com",
    tier: "Plus",
    riskLevel: "medium",
    lifetimeValue: 910,
    orders: [
      {
        id: "ORD-9018",
        item: "Organic Snack Box",
        category: "Grocery",
        purchaseDate: "2026-06-10",
        deliveredDate: "2026-06-12",
        price: 39,
        status: "delivered",
        condition: "new",
        priorRefunds: 2
      }
    ]
  },
  {
    id: "cus_1009",
    name: "Owen Hayes",
    email: "owen.hayes@example.com",
    tier: "Standard",
    riskLevel: "low",
    lifetimeValue: 510,
    orders: [
      {
        id: "ORD-9019",
        item: "Desk Lamp",
        category: "Home",
        purchaseDate: "2026-05-15",
        deliveredDate: "2026-05-19",
        price: 44,
        status: "delivered",
        condition: "new",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1010",
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    tier: "VIP",
    riskLevel: "low",
    lifetimeValue: 4140,
    orders: [
      {
        id: "ORD-9020",
        item: "Carry-on Suitcase",
        category: "Home",
        purchaseDate: "2026-06-01",
        deliveredDate: "2026-06-04",
        price: 188,
        status: "delivered",
        condition: "damaged",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1011",
    name: "Mateo Garcia",
    email: "mateo.garcia@example.com",
    tier: "Standard",
    riskLevel: "medium",
    lifetimeValue: 275,
    orders: [
      {
        id: "ORD-9021",
        item: "Final Sale Watch Strap",
        category: "Apparel",
        purchaseDate: "2026-06-17",
        deliveredDate: "2026-06-21",
        price: 29,
        status: "delivered",
        condition: "new",
        priorRefunds: 1,
        finalSale: true
      }
    ]
  },
  {
    id: "cus_1012",
    name: "Iris Kim",
    email: "iris.kim@example.com",
    tier: "Plus",
    riskLevel: "low",
    lifetimeValue: 1340,
    orders: [
      {
        id: "ORD-9022",
        item: "Bluetooth Keyboard",
        category: "Electronics",
        purchaseDate: "2026-06-12",
        deliveredDate: "2026-06-15",
        price: 69,
        status: "returned",
        condition: "opened",
        returnStarted: "2026-06-20",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1013",
    name: "Cole Bennett",
    email: "cole.bennett@example.com",
    tier: "Standard",
    riskLevel: "high",
    lifetimeValue: 195,
    orders: [
      {
        id: "ORD-9023",
        item: "Action Camera",
        category: "Electronics",
        purchaseDate: "2026-04-20",
        deliveredDate: "2026-04-24",
        price: 119,
        status: "delivered",
        condition: "used",
        priorRefunds: 5,
        flaggedForAbuse: true
      }
    ]
  },
  {
    id: "cus_1014",
    name: "Ava Thompson",
    email: "ava.thompson@example.com",
    tier: "Plus",
    riskLevel: "low",
    lifetimeValue: 1225,
    orders: [
      {
        id: "ORD-9024",
        item: "Linen Sheet Set",
        category: "Home",
        purchaseDate: "2026-06-05",
        deliveredDate: "2026-06-09",
        price: 112,
        status: "delivered",
        condition: "new",
        priorRefunds: 0
      }
    ]
  },
  {
    id: "cus_1015",
    name: "Noah Singh",
    email: "noah.singh@example.com",
    tier: "VIP",
    riskLevel: "medium",
    lifetimeValue: 2510,
    orders: [
      {
        id: "ORD-9025",
        item: "Espresso Grinder",
        category: "Home",
        purchaseDate: "2026-05-30",
        deliveredDate: "2026-06-03",
        price: 215,
        status: "delivered",
        condition: "opened",
        priorRefunds: 2
      }
    ]
  }
];

export function findCustomer(customerId: string) {
  return customers.find((customer) => customer.id === customerId);
}
