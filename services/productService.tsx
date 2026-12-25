import { category } from "@/lib/CategoriesType";
import { Product,  ProductsResponse } from "@/lib/ProductType";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_PRODUCT_API_URL || "https://talent-dent-api.vercel.app";

export async function getProducts(
  page: number = 1,
  limit: number = 12,
  category?: string
): Promise<ProductsResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (category) {
    params.set("category", category);
  }

  const res = await fetch(
    `${API_BASE_URL}/api/products?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    const data = await res.text();
    console.error("API ERROR:", data);
    throw new Error("Failed to fetch products");
  }

  return res.json();
}
export async function getAllCategories(): Promise<category[]> {
  const res = await fetch(
    `${API_BASE_URL}/api/categories`,

    {
      cache: "no-store",
    }

  );

  if (!res.ok) {
    const data = await res.text();
    console.error("Failed to fetch categories:", data);
    throw new Error("Failed to fetch categories");
  }

  return res.json();
}

export async function getSpecificProduct(
  slugProduct: string
): Promise<{ success: boolean; product: Product }> {
  const res = await fetch(`${API_BASE_URL}/api/products/${slugProduct}`,
    {
      cache: "no-store"
    }
  )
  if (!res.ok) {
    throw new Error("Failed to fetch products");

  }
  return res.json()

}