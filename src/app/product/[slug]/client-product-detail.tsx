"use client";
import { useState } from "react";
import Image from "next/image";
import { productType } from "@/lib/product";

interface ClientProductDetailProps {
  product: productType;
  hasImages: boolean;
}

export default function ClientProductDetail({
  product,
  hasImages,
}: ClientProductDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const displayImage =
    hasImages && product.images ? product.images[selectedImageIndex] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Image Section */}
      <div className="flex flex-col gap-4">
        {/* Main Image */}
        <div
          className="w-full bg-slate-800 rounded-xl overflow-hidden flex items-center justify-center"
          style={{ aspectRatio: "1/1" }}
        >
          {displayImage ? (
            <img
              src={displayImage}
              alt={product.title}
              width={600}
              height={600}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <span className="text-gray-500 text-xl">No Image Available</span>
            </div>
          )}
        </div>

        {/* Thumbnail Gallery */}
        {hasImages && product.images && product.images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                  selectedImageIndex === index
                    ? "border-purple-500"
                    : "border-slate-700 hover:border-purple-400"
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.title} - ${index + 1}`}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col justify-between">
        {/* Product Info */}
        <div>
          <div className="mb-4">
            <span className="inline-block bg-purple-600 text-purple-100 text-xs font-bold px-3 py-1 rounded-full">
              Product ID: {product.id}
            </span>
          </div>

          <h1 className="text-5xl font-bold mb-4 text-white">{product.title}</h1>

          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Features / Details */}
          <div className="bg-slate-800 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4 text-purple-300">
              Product Details
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>High-quality product</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>Available in stock</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>Free shipping on orders over $50</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>30-day money-back guarantee</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 px-6 rounded-lg transition transform hover:scale-105">
            Add to Cart
          </button>
          <button className="px-6 py-4 border-2 border-purple-600 text-purple-400 font-bold rounded-lg hover:bg-purple-600 hover:text-white transition">
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}
