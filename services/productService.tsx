import { category } from "@/lib/CategoriesType";
import { Product,  ProductsResponse } from "@/lib/ProductType";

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
    `${process.env.NEXT_PUBLIC_PRODUCT_API_URL}/api/products?${params.toString()}`
  );

console.log("STATUS:", res.status);
  console.log("OK:", res.ok);

  if (!res.ok) {
    const data = await res.text();

    console.error("API ERROR:", data);

    throw new Error("Failed to fetch products");
  }

  return res.json();
}
export async function getAllCategories(): Promise<category[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_PRODUCT_API_URL}/api/categories`,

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
  const res = await fetch(`${process.env.NEXT_PUBLIC_PRODUCT_API_URL}/api/products/${slugProduct}`,
    {
      cache: "force-cache"
    }
  )
  if (!res.ok) {
    throw new Error("Failed to fetch products");

  }
  return res.json()

}