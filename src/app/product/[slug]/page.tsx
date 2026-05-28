import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchProduct } from "@/lib/product";
import ClientProductDetail from "./client-product-detail";

interface DetailProductProps {
  params: Promise<{ slug: string }>;
}

export default async function DetailProduct({ params }: DetailProductProps) {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    notFound();
  }

  const hasImages = !!(product.images && product.images.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black text-white">
      {/* Breadcrumb */}
      <div className="bg-slate-800 py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-purple-400 hover:text-purple-300 transition">
              Home
            </Link>
            <span className="text-gray-500">/</span>
            <Link href="/product" className="text-purple-400 hover:text-purple-300 transition">
              Products
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-gray-300">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ClientProductDetail product={product} hasImages={hasImages} />
      </div>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <Link
          href="/product"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition font-semibold"
        >
          <span>←</span> Back to Products
        </Link>
      </div>
    </div>
  );
}
