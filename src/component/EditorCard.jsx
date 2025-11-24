// import React from "react";
// import { motion } from "framer-motion";

// const EditorCard = ({ user }) => {
//   // Extract first letter of the name
//   const firstLetter = user?.fullName?.charAt(0)?.toUpperCase() || "U";
//   const colors = [
//     "bg-blue-500",
//     "bg-green-500",
//     "bg-purple-500",
//     "bg-pink-500",
//     "bg-orange-500",
//     "bg-red-500",
//   ];
//   // Pick a color based on first letter's char code for consistent coloring
//   const colorClass =
//     colors[firstLetter.charCodeAt(0) % colors.length] || "bg-gray-500";

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ scale: 1.02 }}
//       transition={{ duration: 0.3 }}
//       className="w-full max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300"
//     >
//       <div className="flex items-center p-4">
//         {/* Avatar with first letter */}
//         <motion.div
//           whileHover={{ rotate: 360 }}
//           transition={{ duration: 0.8 }}
//           className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full ${colorClass} text-white text-xl font-bold shadow-md`}
//         >
//           {firstLetter}
//         </motion.div>

//         {/* User info */}
//         <div className="ml-4">
//           <motion.h3 
//             whileHover={{ x: 5 }}
//             className="text-lg font-semibold text-gray-800"
//           >
//             {user?.fullName || "Unknown User"}
//           </motion.h3>
//           <motion.p 
//             whileHover={{ x: 5 }}
//             className="text-sm text-gray-600 truncate"
//           >
//             {user?.email || "No email provided"}
//           </motion.p>
//         </div>

       
//       </div>
//     </motion.div>
//   );
// };

// export default EditorCard;


import React from "react";
import { motion } from "framer-motion";

const EditorCard = ({ user, onDelete }) => {
  // Extract first letter of the name
  const firstLetter = user?.fullName?.charAt(0)?.toUpperCase() || "U";
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-orange-500",
    "bg-red-500",
  ];
  // Pick a color based on first letter's char code for consistent coloring
  const colorClass =
    colors[firstLetter.charCodeAt(0) % colors.length] || "bg-gray-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300"
    >
      <div className="flex items-center p-4">
        {/* Avatar with first letter */}
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.8 }}
          className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full ${colorClass} text-white text-xl font-bold shadow-md`}
        >
          {firstLetter}
        </motion.div>

        {/* User info */}
        <div className="ml-4 flex-1 min-w-0">
          <motion.h3 
            whileHover={{ x: 5 }}
            className="text-lg font-semibold text-gray-800 truncate"
          >
            {user?.fullName || "Unknown User"}
          </motion.h3>
          <motion.p 
            whileHover={{ x: 5 }}
            className="text-sm text-gray-600 truncate"
          >
            {user?.email || "No email provided"}
          </motion.p>
        </div>

        {/* Delete button */}
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="ml-2 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
            title="Delete Editor"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default EditorCard;