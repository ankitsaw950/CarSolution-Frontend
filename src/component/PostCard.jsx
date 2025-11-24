import React from "react";
import { motion } from "framer-motion";

const PostCard = ({ post }) => {
  const {
    name,
    model,
    brand,
    carType,
    variant,
    fuelType,
    transmission,
    image,
    bid = [],
  } = post;

  const topBids = [...bid]
    .filter(b => b?.amount !== undefined) // Filter out bids without amount
    .sort((a, b) => (b?.amount || 0) - (a?.amount || 0)) // Safe sorting
    .slice(0, 2); // Take top 2, 2);

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="w-full  max-w-md mx-auto bg-white shadow-md hover:shadow-lg border hover:border-blue-500 rounded-2xl p-4 transition-all duration-300"
    >
      <div className="w-full h-48 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={`${brand} ${model}`}
          className="w-full h-full object-cover "
        />
      </div>

    <div className="mt-4 space-y-3">
  {/* Main Title with subtle decoration */}
  <div className="relative">
    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
      {name}
    </h2>
    <div className="absolute bottom-0 left-0 w-12 h-1 bg-blue-500 rounded-full"></div>
  </div>

  {/* Details Grid */}
  <div className="grid grid-cols-2 gap-3 mt-5">
    <div className="flex items-start">
      <div className="flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <div className="ml-2">
        <p className="text-xs font-bold text-gray-500">Model</p>
        <p className="text-sm font-semibold text-gray-700">{model}</p>
      </div>
    </div>

    <div className="flex items-start">
      <div className="flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      </div>
      <div className="ml-2">
        <p className="text-xs font-bold text-gray-500">Brand</p>
        <p className="text-sm font-semibold text-gray-700">{brand}</p>
      </div>
    </div>

    <div className="flex items-start">
      <div className="flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div className="ml-2">
        <p className="text-xs font-bold text-gray-500">Type</p>
        <p className="text-sm font-semibold text-gray-700 capitalize">{carType}</p>
      </div>
    </div>

    <div className="flex items-start">
      <div className="flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <div className="ml-2">
        <p className="text-xs font-bold text-gray-500">Variant</p>
        <p className="text-sm font-semibold text-gray-700 capitalize">{variant}</p>
      </div>
    </div>

    <div className="flex items-start">
      <div className="flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="ml-2">
        <p className="text-xs font-bold text-gray-500">Fuel</p>
        <p className="text-sm font-semibold text-gray-700">{fuelType}</p>
      </div>
    </div>

    <div className="flex items-start">
      <div className="flex-shrink-0 mt-0.5">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <div className="ml-2">
        <p className="text-xs font-bold text-gray-500">Transmission</p>
        <p className="text-sm font-semibold text-gray-700">{transmission}</p>
      </div>
    </div>
  </div>
</div>

      {/* Bids Section */}
   {/* Bids Section - Only show if there are bids */}
      {topBids.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-semibold text-gray-800 flex items-center">
              <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Current Bids
            </h3>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              Top {topBids.length}
            </span>
          </div>

          <div className="space-y-3">
            {topBids.map((bid, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-blue-50 to-gray-50 p-3 rounded-lg border border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${index === 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      <span className="font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Bid Amount</p>
                      <p className="text-lg font-bold text-gray-800">
                        ₹{bid.amount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-500">Placed On</p>
                    <p className="text-sm font-semibold text-gray-700">
                      {new Date(bid.bidAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </p>
                  </div>
                </div>
                
                {index === 0 && (
                  <div className="mt-2 flex items-center">
                    <svg className="w-4 h-4 mr-1 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-medium text-yellow-700">Leading Bid</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PostCard;




