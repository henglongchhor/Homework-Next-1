import { productType } from "@/lib/product";
import Image from "next/image";

export default function ProductCardComponent({
  id,
  title,
  description,
  images,
}: productType) {
  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 h-full flex flex-col">
      {/* Image Container */}
      {images && images.length > 0 ? (
        <div className="w-full h-56 overflow-hidden bg-slate-700">
          <Image
            src={images[0]}
            alt={title}
            width={600}
            height={360}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
            unoptimized
          />
        </div>
      ) : (
        <div className="w-full h-56 bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
          <span className="text-gray-400">No Image</span>
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">ID: {id}</span>
          <h3 className="text-xl font-bold text-white mt-2 line-clamp-2 group-hover:text-purple-300 transition">
            {title}
          </h3>
          <p className="text-sm text-gray-300 mt-3 line-clamp-2">{description}</p>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-600">
          <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-2 px-4 rounded-lg transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
