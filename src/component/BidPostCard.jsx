import React from "react";
import { motion } from "framer-motion";

const BidPostCard = ({ post, onPlaceBid, onUpdateBid }) => {
  const {
    name,
    model,
    brand,
    carType,
    variant,
    fuelType,
    transmission,
    image,
    topBids = [],
  } = post;

  console.log("Post data:", name);

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="w-full max-w-md mx-auto bg-white shadow-md hover:shadow-lg border hover:border-blue-500 rounded-2xl p-4 transition-all duration-300"
    >
      <div className="w-full h-48 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={`${brand} ${model}`}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-4 space-y-3">
        <div className="relative">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            {name}
          </h2>
          <div className="absolute bottom-0 left-0 w-12 h-1 bg-blue-500 rounded-full"></div>
        </div>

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

          {/* Other specification items remain the same */}
          {/* ... */}
        </div>
      </div>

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

      {/* Action Buttons */}
      <div className="mt-6 flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPlaceBid}
          className="flex-1 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-300"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Place Bid
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onUpdateBid}
          className="flex-1 flex items-center justify-center bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 px-4 rounded-lg transition-colors duration-300"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Update Bid
        </motion.button>
      </div>
    </motion.div>
  );
};

export default BidPostCard;