// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { getAllcars} from '../../services/carService';
// import AddCar from '../../component/AddCar';

// const CarList = () => {
//   const [cars, setCars] = useState([]);
//   const [selectedCar, setSelectedCar] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [updateLoading, setUpdateLoading] = useState(false);

//   useEffect(() => {
//     fetchCars();
//   }, []);

//   const fetchCars = async () => {
//     try {
//       setLoading(true);
//       const response = await getAllcars();
//       console.log(response.data.data)
//       setCars(response.data.data);
//     } catch (error) {
//       console.error('Error fetching cars:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCarClick = (car) => {
//     setSelectedCar(car);
//     setIsModalOpen(true);
//   };

//   const handleUpdate = async (updatedData) => {
//     try {
//       setUpdateLoading(true);
//       const response = await updateCar(selectedCar._id, updatedData);
//       setCars(cars.map(car => car._id === selectedCar._id ? response.data.car : car));
//       setIsModalOpen(false);
//     } catch (error) {
//       console.error('Error updating car:', error);
//     } finally {
//       setUpdateLoading(false);
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold text-gray-800">Car Inventory</h1>
//         <button
//           onClick={() => setIsAddModalOpen(true)}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
//         >
//           Add New Car
//         </button>
//       </div>

//       {loading && cars.length === 0 ? (
//         <div className="text-center py-12">Loading cars...</div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {cars.map((car) => (
//             <CarCard key={car._id} car={car} onClick={() => handleCarClick(car)} />
//           ))}
//         </div>
//       )}

//       {/* Car Details Modal */}
//       {isModalOpen && selectedCar && (
//         <CarDetailsModal 
//           car={selectedCar} 
//           onClose={() => setIsModalOpen(false)} 
//           onUpdate={handleUpdate}
//           loading={updateLoading}
//         />
//       )}

//       {/* Add Car Modal */}
//       {isAddModalOpen && (
//         <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
//           >
//             <AddCar 
//               onSuccess={() => {
//                 setIsAddModalOpen(false);
//                 fetchCars();
//               }} 
//               onClose={() => setIsAddModalOpen(false)}
//             />
//           </motion.div>
//         </div>
//       )}
//     </div>
//   );
// };

// const CarCard = ({ car, onClick }) => {
//   return (
//     <motion.div
//       whileHover={{ y: -5 }}
//       onClick={onClick}
//       className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
//     >
//       <div className="h-48 overflow-hidden">
//         <img 
//           src={car.image} 
//           alt={`${car.brand} ${car.model}`} 
//           className="w-full h-full object-cover"
//         />
//       </div>
//       <div className="p-4">
//         <h3 className="text-lg font-semibold text-gray-800">{car.brand} {car.model}</h3>
//         <div className="flex justify-between items-center mt-2">
//           <span className="text-blue-600 font-bold">₹{car.price.toLocaleString()}</span>
//           <span className="text-sm text-gray-500 capitalize">{car.carType}</span>
//         </div>
//         <div className="flex items-center mt-3 text-sm text-gray-600">
//           <span className="capitalize mr-2">{car.fuelType}</span>
//           <span className="mx-1">•</span>
//           <span className="capitalize">{car.transmission}</span>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// const CarDetailsModal = ({ car, onClose, onUpdate, loading }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     name: car.name,
//     model: car.model,
//     brand: car.brand,
//     price: car.price,
//     carType: car.carType,
//     variant: car.variant,
//     fuelType: car.fuelType,
//     transmission: car.transmission,
//     description: car.description
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onUpdate(formData);
//   };

//   return (
//     <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
//       >
//         <div className="p-6">
//           <div className="flex justify-between items-center border-b pb-4 mb-6">
//             <h2 className="text-2xl font-bold text-gray-800">
//               {car.brand} {car.model} Details
//             </h2>
//             <button
//               onClick={onClose}
//               className="text-gray-500 hover:text-gray-700 text-xl"
//             >
//               ✕
//             </button>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Left Column - Image */}
//             <div>
//               <img
//                 src={car.image}
//                 alt={`${car.brand} ${car.model}`}
//                 className="w-full h-64 object-contain rounded-lg"
//               />
//             </div>

//             {/* Right Column - Details */}
//             <div>
//               {isEditing ? (
//                 <form onSubmit={handleSubmit}>
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
//                       <input
//                         type="text"
//                         name="model"
//                         value={formData.model}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
//                       <input
//                         type="number"
//                         name="price"
//                         value={formData.price}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                       <textarea
//                         name="description"
//                         value={formData.description}
//                         onChange={handleChange}
//                         rows="3"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                       ></textarea>
//                     </div>
//                   </div>
//                 </form>
//               ) : (
//                 <div className="space-y-4">
//                   <div>
//                     <h3 className="text-xl font-semibold">{car.name}</h3>
//                     <p className="text-gray-600">{car.brand} {car.model}</p>
//                   </div>
//                   <div className="grid grid-cols-2 gap-4">
//                     <div>
//                       <p className="text-sm text-gray-500">Type</p>
//                       <p className="font-medium capitalize">{car.carType}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500">Variant</p>
//                       <p className="font-medium capitalize">{car.variant}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500">Fuel Type</p>
//                       <p className="font-medium capitalize">{car.fuelType}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500">Transmission</p>
//                       <p className="font-medium capitalize">{car.transmission}</p>
//                     </div>
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">Price</p>
//                     <p className="text-lg font-bold">₹{car.price.toLocaleString()}</p>
//                   </div>
//                   {car.description && (
//                     <div>
//                       <p className="text-sm text-gray-500">Description</p>
//                       <p className="text-gray-700">{car.description}</p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="mt-8 flex justify-end space-x-3">
//             {isEditing ? (
//               <>
//                 <button
//                   onClick={() => setIsEditing(false)}
//                   className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleSubmit}
//                   disabled={loading}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-70"
//                 >
//                   {loading ? 'Saving...' : 'Save Changes'}
//                 </button>
//               </>
//             ) : (
//               <button
//                 onClick={() => setIsEditing(true)}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//               >
//                 Edit Details
//               </button>
//             )}
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default CarList;






import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllcars, updateCar } from '../../services/carService';
import AddCar from '../../component/AddCar';
import { FiEdit, FiTrash2, FiX, FiPlus, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const CarList = () => {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 8;
  const modalRef = useRef();

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await getAllcars();
      setCars(response.data.data || []);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter cars based on search term
  const filteredCars = cars.filter(car => 
    car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.carType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const handleCarClick = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  const handleUpdate = async (updatedData) => {
    try {
      setUpdateLoading(true);
      const response = await updateCar(selectedCar._id, updatedData);
      console.log("Update car response : ",response)
      setCars(cars.map(car => car._id === selectedCar._id ? response.data.car : car));
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error updating car:', error);
    } finally {
      setUpdateLoading(false);
    }
  };

  // Close modal when clicking outside
  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      setIsModalOpen(false);
      setIsAddModalOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Available Cars</h1>
            <p className="text-gray-600">Manage your vehicle collection</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search cars..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
            
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
            >
              <FiPlus size={18} />
              Add New Car
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Loading State */}
          {loading && cars.length === 0 ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-3"></div>
              <p className="text-gray-600">Loading car inventory...</p>
            </div>
          ) : (
            <>
              {/* Empty State */}
              {filteredCars.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-gray-500 mb-4">No cars found</p>
                  {searchTerm ? (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Clear search
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsAddModalOpen(true)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Add your first car
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Car Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                    {currentCars.map((car) => (
                      <CarCard key={car._id} car={car} onClick={() => handleCarClick(car)} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-between items-center px-6 py-4 border-t border-gray-200">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="flex items-center gap-1 px-3 py-1 rounded-md disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:bg-gray-100"
                      >
                        <FiChevronLeft size={18} />
                        Previous
                      </button>
                      
                      <div className="flex gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-8 h-8 rounded-md ${currentPage === page ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>
                      
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="flex items-center gap-1 px-3 py-1 rounded-md disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 hover:bg-gray-100"
                      >
                        Next
                        <FiChevronRight size={18} />
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Car Details Modal */}
      <AnimatePresence>
        {isModalOpen && selectedCar && (
          <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              ref={modalRef}
            >
              <CarDetailsModal 
                car={selectedCar} 
                onClose={() => setIsModalOpen(false)} 
                onUpdate={handleUpdate}
                loading={updateLoading}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Car Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              ref={modalRef}
            >
              <AddCar 
                onSuccess={() => {
                  setIsAddModalOpen(false);
                  fetchCars();
                  setCurrentPage(1); // Reset to first page to see the new car
                }} 
                onClose={() => setIsAddModalOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CarCard = ({ car, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-all duration-200"
    >
      <div className="h-48 overflow-hidden relative">
        <img 
          src={car.image} 
          alt={`${car.brand} ${car.model}`} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
          {car.carType}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">{car.brand} {car.model}</h3>
            <p className="text-sm text-gray-500">{car.name}</p>
          </div>
          <span className="text-blue-600 font-bold whitespace-nowrap">₹{car.price.toLocaleString()}</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded capitalize">{car.fuelType}</span>
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded capitalize">{car.transmission}</span>
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded capitalize">{car.variant}</span>
        </div>
      </div>
    </motion.div>
  );
};

const CarDetailsModal = ({ car, onClose, onUpdate, loading }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: car.name,
    model: car.model,
    brand: car.brand,
    price: car.price,
    carType: car.carType,
    variant: car.variant,
    fuelType: car.fuelType,
    transmission: car.transmission,
    description: car.description
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center border-b pb-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {isEditing ? 'Edit Car Details' : `${car.brand} ${car.model} Details`}
        </h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
        >
          <FiX size={24} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Image */}
        <div className="flex flex-col gap-4">
          <div className="bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-64 object-contain"
            />
          </div>
          {!isEditing && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Type</p>
                <p className="font-medium capitalize">{car.carType}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Variant</p>
                <p className="font-medium capitalize">{car.variant}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Fuel</p>
                <p className="font-medium capitalize">{car.fuelType}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Transmission</p>
                <p className="font-medium capitalize">{car.transmission}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg col-span-2">
                <p className="text-xs text-gray-500">Price</p>
                <p className="text-lg font-bold">₹{car.price.toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Details */}
        <div>
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Brand*</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Model*</label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name*</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price*</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">{car.name}</h3>
                <p className="text-gray-600">{car.brand} {car.model}</p>
              </div>
              
              {car.description && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p className="text-gray-700 whitespace-pre-line">{car.description}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-end gap-3 border-t pt-4">
        {isEditing ? (
          <>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-70 transition-colors"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <FiEdit size={16} />
                  Save Changes
                </>
              )}
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FiEdit size={16} />
              Edit Details
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CarList;