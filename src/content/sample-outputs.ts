export const ecommerceSampleJson = `{
  "source": "https://shop.example.com/category/widgets",
  "extracted_at": "2026-05-09T12:00:00Z",
  "products": [
    {
      "sku": "WDG-204",
      "name": "GhostDrone Mini",
      "price": { "amount": 129.99, "currency": "USD" },
      "in_stock": true,
      "images": ["https://cdn.example.com/wdg-204-front.webp"]
    },
    {
      "sku": "WDG-881",
      "name": "Spectre Lens Kit",
      "price": { "amount": 64.5, "currency": "USD" },
      "in_stock": false,
      "images": []
    }
  ]
}`;

export const contactsSampleJson = `{
  "source": "https://agency.example.com/contact",
  "extracted_at": "2026-05-09T12:05:00Z",
  "contacts": [
    {
      "company": "Northwind Labs",
      "emails": ["hello@northwind.example"],
      "phones": ["+1-415-555-0199"],
      "social": { "linkedin": "linkedin.com/company/northwind" },
      "hq": { "city": "San Francisco", "country": "US" }
    }
  ]
}`;
