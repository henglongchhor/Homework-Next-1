"use client";
import { useEffect, useState } from "react";
import { productType, fetchAllProducts } from "@/lib/product";
import ProductCardComponent from "@/components/product/product-card";
import Link from "next/link";

export default function ProductPage() {
  const [products, setProduct] = useState<productType[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch products
  useEffect(() => {
    async function getData() {
      try {
        setLoading(true);
        const productsArray = await fetchAllProducts();
        setProduct(productsArray);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  // Derived state for filtered products
  const filteredProducts = products.filter((product) => {
    const title = product.title?.toLowerCase() || "";
    const description = product.description?.toLowerCase() || "";
    const term = searchTerm.toLowerCase();
    return title.includes(term) || description.includes(term);
  });

  const handleClear = () => setSearchTerm("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16 px-4 mb-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg text-purple-100 mb-8">Explore our premium collection</p>
          
          {/* Search Bar */}
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
            {searchTerm && (
              <button
                onClick={handleClear}
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <p className="text-gray-400 text-xl">Loading products...</p>
          </div>
        ) : filteredProducts && filteredProducts.length > 0 ? (
          <>
            <p className="text-gray-400 mb-6">
              Showing <span className="font-bold text-white">{filteredProducts.length}</span> product
              {filteredProducts.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group"
                >
                  <div className="cursor-pointer h-full">
                    <ProductCardComponent
                      id={product.id}
                      title={product.title}
                      description={product.description}
                      images={product.images}
                      slug={product.slug}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="flex justify-center items-center h-48">
            <p className="text-gray-400 text-xl">
              {searchTerm ? "No products found matching your search." : "No products available."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
