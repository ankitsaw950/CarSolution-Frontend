import React from "react";
import { motion } from "framer-motion";

const EditorPostCard = ({ post }) => {
  const {
    name,
    model,
    brand,
    carType,
    variant,
    fuelType,
    transmission,
    image,
  } = post;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="w-full max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:border-blue-400 transition-all duration-300"
    >
      {/* Image with gradient overlay */}
      <div className="relative h-48 w-full overflow-hidden">
        <motion.img
          src={image}
          alt={`${brand} ${model}`}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="inline-block bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
            {brand}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <div className="mb-3">
          <h2 className="text-xl font-bold text-gray-800 line-clamp-1">{name}</h2>
          <p className="text-sm text-gray-500">{model}</p>
        </div>

        {/* Specifications Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Model */}
          <div className="flex items-center">
            <div className="p-1.5 mr-2 bg-blue-50 rounded-full">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Model</p>
              <p className="text-sm font-medium text-gray-700">{model}</p>
            </div>
          </div>

          {/* Brand */}
          <div className="flex items-center">
            <div className="p-1.5 mr-2 bg-blue-50 rounded-full">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Brand</p>
              <p className="text-sm font-medium text-gray-700">{brand}</p>
            </div>
          </div>

          {/* Car Type */}
          <div className="flex items-center">
            <div className="p-1.5 mr-2 bg-blue-50 rounded-full">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Type</p>
              <p className="text-sm font-medium text-gray-700 capitalize">{carType}</p>
            </div>
          </div>

          {/* Variant */}
          <div className="flex items-center">
            <div className="p-1.5 mr-2 bg-blue-50 rounded-full">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Variant</p>
              <p className="text-sm font-medium text-gray-700 capitalize">{variant}</p>
            </div>
          </div>

          {/* Fuel Type */}
          <div className="flex items-center">
            <div className="p-1.5 mr-2 bg-blue-50 rounded-full">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Fuel</p>
              <p className="text-sm font-medium text-gray-700">{fuelType}</p>
            </div>
          </div>

          {/* Transmission */}
          <div className="flex items-center">
            <div className="p-1.5 mr-2 bg-blue-50 rounded-full">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Transmission</p>
              <p className="text-sm font-medium text-gray-700">{transmission}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EditorPostCard;