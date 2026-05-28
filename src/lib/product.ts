export type productType = {
  id: number;
  title: string;
  description: string;
  images?: string[];
  slug?: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Clean images array from API. 
 * Some APIs return images as stringified JSON inside the array, e.g., ["[\"url\"]"]
 */
export function cleanImages(images: any): string[] {
  if (!images || !Array.isArray(images)) return [];
  
  return images.flatMap((img) => {
    if (typeof img !== "string") return [];
    
    // Handle double-stringified JSON if present
    if (img.startsWith('["') || img.startsWith('["')) {
      try {
        const parsed = JSON.parse(img);
        return Array.isArray(parsed) ? parsed : [img];
      } catch {
        return [img];
      }
    }
    
    // Simple URL cleanup
    return [img.replace(/[\[\]"]/g, "")];
  }).filter(url => url && url.startsWith("http"));
}

export async function fetchProduct(slug: string): Promise<productType | null> {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/products/${slug}`, {
      cache: "no-store",
    });

    if (response.ok) {
      const product = await response.json();
      return {
        ...product,
        images: cleanImages(product.images)
      };
    }

    if (response.status === 404) {
      const products = await fetchAllProducts();
      const product = products.find((p: productType) => {
        if (p.id.toString() === slug) return true;
        if (p.slug === slug) return true;

        const titleSlug = p.title
          ?.toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_-]+/g, "-")
          .replace(/^-+|-+$/g, "");
        return titleSlug === slug;
      });

      return product || null;
    }

    return null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function fetchAllProducts(): Promise<productType[]> {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/products`, {
      cache: "no-store",
    });
    if (!response.ok) return [];

    const data = await response.json();
    const products: productType[] = Array.isArray(data) 
      ? data 
      : (data.products || data.data || []);
    
    return products.map(p => ({
      ...p,
      images: cleanImages(p.images)
    }));
  } catch (error) {
    console.error("Error fetching all products:", error);
    return [];
  }
}