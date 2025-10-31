import { http, HttpResponse } from "msw";

export const handlers = [
  // 🧩 GET /products
  http.get("/products", () => {
    return HttpResponse.json({
      products: [
        {
          id: 1,
          title: "iPhone 14",
          price: "1200.00",
          category: "smartphones",
          stock_status: "instock",
          stock_quantity: 10,
          tags: ["apple", "mobile"],
          on_sale: false,
          created_at: "2025-01-01T10:00:00Z",
          updatedAt: "2025-02-01T10:00:00Z",
        },
        {
          id: 2,
          title: "MacBook Pro",
          price: "2500.00",
          category: "laptops",
          stock_status: "instock",
          stock_quantity: 5,
          tags: ["apple", "laptop"],
          on_sale: true,
          created_at: "2025-01-05T10:00:00Z",
          updatedAt: "2025-02-05T10:00:00Z",
        },
      ],
    });
  }),

  // 🧩 POST /evaluate
  http.post("/evaluate", async ({ request }) => {
    const body = await request.json();

    // If user filters expensive items
    if (body.conditions?.includes("price > 2000")) {
      return HttpResponse.json({
        products: [
          {
            id: 2,
            title: "MacBook Pro",
            price: "2500.00",
            category: "laptops",
            stock_status: "instock",
            stock_quantity: 5,
            tags: ["apple", "laptop"],
            on_sale: true,
            created_at: "2025-01-05T10:00:00Z",
            updatedAt: "2025-02-05T10:00:00Z",
          },
        ],
      });
    }

    // Default fallback (all products)
    return HttpResponse.json({
      products: [
        {
          id: 1,
          title: "iPhone 14",
          price: "1200.00",
          category: "smartphones",
          stock_status: "instock",
          stock_quantity: 10,
          tags: ["apple", "mobile"],
          on_sale: false,
          created_at: "2025-01-01T10:00:00Z",
          updatedAt: "2025-02-01T10:00:00Z",
        },
        {
          id: 2,
          title: "MacBook Pro",
          price: "2500.00",
          category: "laptops",
          stock_status: "instock",
          stock_quantity: 5,
          tags: ["apple", "laptop"],
          on_sale: true,
          created_at: "2025-01-05T10:00:00Z",
          updatedAt: "2025-02-05T10:00:00Z",
        },
      ],
    });
  }),
];
