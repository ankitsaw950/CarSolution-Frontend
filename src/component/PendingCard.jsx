import React from 'react';
import { motion } from 'framer-motion';

const PendingCard = ({ salesman }) => {
  // Get first letter for avatar if no image
  const firstLetter = salesman?.fullName?.charAt(0)?.toUpperCase() || 'S';
  
  // Color based on name for consistent avatar coloring
  const colors = [
    'bg-blue-100 text-blue-600',
    'bg-green-100 text-green-600',
    'bg-purple-100 text-purple-600',
    'bg-pink-100 text-pink-600',
    'bg-orange-100 text-orange-600'
  ];
  const colorClass = colors[firstLetter.charCodeAt(0) % colors.length] || 'bg-gray-100 text-gray-600';

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* Image/avatar section */}
      <div className="flex justify-center pt-6">
        {salesman.avatar ? (
          <img 
            src={salesman.avatar} 
            alt={salesman.fullName} 
            className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md"
          />
        ) : (
          <div className={`${colorClass} w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold shadow-md`}>
            {firstLetter}
          </div>
        )}
      </div>

      {/* Information section */}
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{salesman.fullName}</h3>
        <p className="text-sm text-gray-600 truncate">{salesman.email}</p>
        
        {/* Brand names */}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {salesman.brandName?.length > 0 ? (
            salesman.brandName.map((brand, index) => (
              <span 
                key={index} 
                className="inline-block bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full"
              >
                {brand}
              </span>
            ))
          ) : (
            <span className="inline-block bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full">
              No brands assigned
            </span>
          )}
        </div>
      </div>

      {/* Status indicator */}
      <div className="bg-yellow-50 px-4 py-2 border-t border-yellow-100">
        <div className="flex items-center justify-center space-x-2">
          <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
          <span className="text-xs font-medium text-yellow-700">Pending Approval</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PendingCard;