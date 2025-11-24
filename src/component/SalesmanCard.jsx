import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SalesmanCard = ({ salesman }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calculateAge = (dob) => {
    if (!dob) return 'N/A';
    const birthDate = new Date(dob);
    const diff = Date.now() - birthDate.getTime();
    const ageDate = new Date(diff);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  return (
    <>
      {/* Card */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        onClick={() => setIsModalOpen(true)}
        className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer border border-gray-200 hover:shadow-lg transition-all"
      >
        {/* Image */}
        <div className="flex justify-center pt-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-blue-500">
            <img
              src={salesman.avatar || '/default-avatar.png'}
              alt={salesman.fullName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Basic Info */}
        <div className="p-4 text-center">
          <h3 className="text-lg font-semibold text-gray-800">{salesman.fullName}</h3>
          <p className="text-sm text-gray-600">{salesman.email}</p>
          <div className="mt-2">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              {salesman.brandName?.join(', ') || 'No brands'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Salesman Details</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="col-span-1 flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500 mb-4">
                    <img
                      src={salesman.avatar || '/default-avatar.png'}
                      alt={salesman.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800">{salesman.fullName}</h3>
                  <p className="text-blue-600">{salesman.email}</p>
                  <p className="text-sm text-gray-500 mt-2">Employee ID: {salesman._id}</p>
                  
                  <div className="mt-4 w-full">
                    <h4 className="font-medium text-gray-700 mb-2">Brands</h4>
                    <div className="flex flex-wrap gap-2">
                      {salesman.brandName?.map((brand, i) => (
                        <span key={i} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="col-span-2 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-bold text-gray-700 mb-2">Personal Information</h4>
                      <p><span className="text-gray-600 font-semibold mr-3">Gender: </span> {salesman.gender || 'N/A'}</p>
                      <p><span className="text-gray-600 font-semibold mr-3">DOB: </span> {salesman.dob ? new Date(salesman.dob).toLocaleDateString() : 'N/A'}</p>
                      <p><span className="text-gray-600 font-semibold mr-3">Age:</span> {calculateAge(salesman.dob)}</p>
                      <p><span className="text-gray-600 font-semibold mr-3">Phone:</span> {salesman.phone || 'N/A'}</p>
                      <p><span className="text-gray-600 font-semibold ">Aadhar:</span> {salesman.addharNumber || 'N/A'}</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-bold text-gray-700 mb-2">Address</h4>
                      {salesman.address?.length > 0 ? (
                        salesman.address.map((addr, i) => (
                          <div key={i} className="mb-2 last:mb-0">
                            <p>{addr.street}</p>
                            <p>{addr.city}, {addr.state}</p>
                            <p>{addr.country} - {addr.pincode}</p>
                          </div>
                        ))
                      ) : (
                        <p>No address provided</p>
                      )}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg col-span-2">
                      <h4 className="font-medium text-gray-700 mb-2">Documents</h4>
                      <div className="flex flex-wrap gap-4">
                        {salesman.addharPic && (
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Aadhar Card</p>
                            <img 
                              src={salesman.addharPic} 
                              alt="Aadhar Card" 
                              className="h-32 border rounded"
                            />
                          </div>
                        )}
                        {salesman.employeeIdPic && (
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Employee ID</p>
                            <img 
                              src={salesman.employeeIdPic} 
                              alt="Employee ID" 
                              className="h-32 border rounded"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default SalesmanCard;