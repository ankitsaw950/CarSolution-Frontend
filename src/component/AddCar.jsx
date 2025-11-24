// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { addCar } from '../services/carService';

// const AddCar = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     model: '',
//     brand: '',
//     price: '',
//     carType: '',
//     variant: '',
//     fuelType: '',
//     transmission: '',
//     image: null,
//     description: ''
//   });
  
//   const [previewImage, setPreviewImage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   const carTypes = ["SUV", "Sedan", "Hatchback", "Truck", "Coupe", "Convertible", "Minivan", "Wagon"];
//   const variants = ["lower", "mid", "higher"];
//   const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
//   const transmissions = ["Manual", "Automatic"];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData(prev => ({ ...prev, image: file }));
      
//       // Create preview
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreviewImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.name.trim()) newErrors.name = 'Name is required';
//     if (!formData.model.trim()) newErrors.model = 'Model is required';
//     if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
//     if (!formData.price || isNaN(formData.price)) newErrors.price = 'Valid price is required';
//     if (!formData.carType) newErrors.carType = 'Car type is required';
//     if (!formData.variant) newErrors.variant = 'Variant is required';
//     if (!formData.fuelType) newErrors.fuelType = 'Fuel type is required';
//     if (!formData.transmission) newErrors.transmission = 'Transmission is required';
//     if (!formData.image) newErrors.image = 'Image is required';

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) return;

//     setLoading(true);
    
//     try {
//       const formDataToSend = new FormData();
//       formDataToSend.append('name', formData.name);
//       formDataToSend.append('model', formData.model);
//       formDataToSend.append('brand', formData.brand);
//       formDataToSend.append('price', formData.price);
//       formDataToSend.append('carType', formData.carType);
//       formDataToSend.append('variant', formData.variant);
//       formDataToSend.append('fuelType', formData.fuelType);
//       formDataToSend.append('transmission', formData.transmission);
//       formDataToSend.append('description', formData.description);
//       formDataToSend.append('image', formData.image);

//       const response = await addCar(formDataToSend);
//       console.log("Response on adding the car",response)

//       alert('Car created successfully!');
//       // Reset form
//       setFormData({
//         name: '',
//         model: '',
//         brand: '',
//         price: '',
//         carType: '',
//         variant: '',
//         fuelType: '',
//         transmission: '',
//         image: null,
//         description: ''
//       });
//       setPreviewImage(null);
//     } catch (error) {
//       console.error('Error creating car:', error);
//       alert(error.response?.data?.message || 'Failed to create car');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Car</h2>
      
      // <form onSubmit={handleSubmit}>
      //   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      //     {/* Basic Information */}
      //     <div className="space-y-4">
      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Name*</label>
      //         <input
      //           type="text"
      //           name="name"
      //           value={formData.name}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.name ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         />
      //         {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
      //       </div>

      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Model*</label>
      //         <input
      //           type="text"
      //           name="model"
      //           value={formData.model}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.model ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         />
      //         {errors.model && <p className="mt-1 text-sm text-red-500">{errors.model}</p>}
      //       </div>

      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Brand*</label>
      //         <input
      //           type="text"
      //           name="brand"
      //           value={formData.brand}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.brand ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         />
      //         {errors.brand && <p className="mt-1 text-sm text-red-500">{errors.brand}</p>}
      //       </div>

      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Price*</label>
      //         <input
      //           type="number"
      //           name="price"
      //           value={formData.price}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.price ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         />
      //         {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
      //       </div>
      //     </div>

      //     {/* Specifications */}
      //     <div className="space-y-4">
      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Car Type*</label>
      //         <select
      //           name="carType"
      //           value={formData.carType}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.carType ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         >
      //           <option value="">Select car type</option>
      //           {carTypes.map(type => (
      //             <option key={type} value={type}>{type}</option>
      //           ))}
      //         </select>
      //         {errors.carType && <p className="mt-1 text-sm text-red-500">{errors.carType}</p>}
      //       </div>

      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Variant*</label>
      //         <select
      //           name="variant"
      //           value={formData.variant}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.variant ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         >
      //           <option value="">Select variant</option>
      //           {variants.map(variant => (
      //             <option key={variant} value={variant}>{variant}</option>
      //           ))}
      //         </select>
      //         {errors.variant && <p className="mt-1 text-sm text-red-500">{errors.variant}</p>}
      //       </div>

      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type*</label>
      //         <select
      //           name="fuelType"
      //           value={formData.fuelType}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.fuelType ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         >
      //           <option value="">Select fuel type</option>
      //           {fuelTypes.map(fuel => (
      //             <option key={fuel} value={fuel}>{fuel}</option>
      //           ))}
      //         </select>
      //         {errors.fuelType && <p className="mt-1 text-sm text-red-500">{errors.fuelType}</p>}
      //       </div>

      //       <div>
      //         <label className="block text-sm font-medium text-gray-700 mb-1">Transmission*</label>
      //         <select
      //           name="transmission"
      //           value={formData.transmission}
      //           onChange={handleChange}
      //           className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
      //             errors.transmission ? 'border-red-500' : 'border-gray-300'
      //           }`}
      //         >
      //           <option value="">Select transmission</option>
      //           {transmissions.map(trans => (
      //             <option key={trans} value={trans}>{trans}</option>
      //           ))}
      //         </select>
      //         {errors.transmission && <p className="mt-1 text-sm text-red-500">{errors.transmission}</p>}
      //       </div>
      //     </div>
      //   </div>

      //   {/* Image Upload */}
      //   <div className="mt-6">
      //     <label className="block text-sm font-medium text-gray-700 mb-1">Image*</label>
      //     <div className="flex items-center space-x-4">
      //       <label className="flex flex-col items-center px-4 py-6 bg-white rounded-lg border border-dashed border-gray-300 cursor-pointer hover:bg-gray-50">
      //         <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      //         </svg>
      //         <span className="mt-2 text-sm text-gray-600">Upload Image</span>
      //         <input 
      //           type="file" 
      //           name="image"
      //           onChange={handleImageChange}
      //           className="hidden"
      //           accept="image/*"
      //         />
      //       </label>
      //       {previewImage && (
      //         <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
      //           <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
      //         </div>
      //       )}
      //     </div>
      //     {errors.image && <p className="mt-1 text-sm text-red-500">{errors.image}</p>}
      //   </div>

      //   {/* Description */}
      //   <div className="mt-6">
      //     <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
      //     <textarea
      //       name="description"
      //       value={formData.description}
      //       onChange={handleChange}
      //       rows="3"
      //       className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      //     ></textarea>
      //   </div>

      //   {/* Submit Button */}
      //   <div className="mt-8">
      //     <motion.button
      //       type="submit"
      //       whileHover={{ scale: 1.02 }}
      //       whileTap={{ scale: 0.98 }}
      //       disabled={loading}
      //       className={`w-full px-6 py-3 rounded-lg text-white font-medium ${
      //         loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
      //       } transition-colors`}
      //     >
      //       {loading ? (
      //         <span className="flex items-center justify-center">
      //           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      //             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      //             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      //           </svg>
      //           Creating...
      //         </span>
      //       ) : 'Create Car'}
      //     </motion.button>
      //   </div>
      // </form>
//     </div>
//   );
// };

// export default AddCar;





import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { addCar } from '../services/carService';

const AddCar = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    brand: '',
    price: '',
    carType: '',
    variant: '',
    fuelType: '',
    transmission: '',
    image: null,
    description: ''
  });
  
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const carTypes = ["SUV", "Sedan", "Hatchback", "Truck", "Coupe", "Convertible", "Minivan", "Wagon"];
  const variants = ["lower", "mid", "higher"];
  const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
  const transmissions = ["Manual", "Automatic"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
    if (!formData.price || isNaN(formData.price)) newErrors.price = 'Valid price is required';
    if (!formData.carType) newErrors.carType = 'Car type is required';
    if (!formData.variant) newErrors.variant = 'Variant is required';
    if (!formData.fuelType) newErrors.fuelType = 'Fuel type is required';
    if (!formData.transmission) newErrors.transmission = 'Transmission is required';
    if (!formData.image) newErrors.image = 'Image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('model', formData.model);
      formDataToSend.append('brand', formData.brand);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('carType', formData.carType);
      formDataToSend.append('variant', formData.variant);
      formDataToSend.append('fuelType', formData.fuelType);
      formDataToSend.append('transmission', formData.transmission);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('image', formData.image);

      const response = await addCar(formDataToSend);

      alert('Car created successfully!');
      // Reset form
      setFormData({
        name: '',
        model: '',
        brand: '',
        price: '',
        carType: '',
        variant: '',
        fuelType: '',
        transmission: '',
        image: null,
        description: ''
      });
      setPreviewImage(null);
      
      // Call success handler
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Error creating car:', error);
      alert(error.response?.data?.message || 'Failed to create car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md relative">
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 focus:outline-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Car</h2>
      
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name*</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Model*</label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.model ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.model && <p className="mt-1 text-sm text-red-500">{errors.model}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand*</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.brand ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.brand && <p className="mt-1 text-sm text-red-500">{errors.brand}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price*</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.price ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
            </div>
          </div>

          {/* Specifications */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Car Type*</label>
              <select
                name="carType"
                value={formData.carType}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.carType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select car type</option>
                {carTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.carType && <p className="mt-1 text-sm text-red-500">{errors.carType}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Variant*</label>
              <select
                name="variant"
                value={formData.variant}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.variant ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select variant</option>
                {variants.map(variant => (
                  <option key={variant} value={variant}>{variant}</option>
                ))}
              </select>
              {errors.variant && <p className="mt-1 text-sm text-red-500">{errors.variant}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Type*</label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.fuelType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select fuel type</option>
                {fuelTypes.map(fuel => (
                  <option key={fuel} value={fuel}>{fuel}</option>
                ))}
              </select>
              {errors.fuelType && <p className="mt-1 text-sm text-red-500">{errors.fuelType}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transmission*</label>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.transmission ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select transmission</option>
                {transmissions.map(trans => (
                  <option key={trans} value={trans}>{trans}</option>
                ))}
              </select>
              {errors.transmission && <p className="mt-1 text-sm text-red-500">{errors.transmission}</p>}
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Image*</label>
          <div className="flex items-center space-x-4">
            <label className="flex flex-col items-center px-4 py-6 bg-white rounded-lg border border-dashed border-gray-300 cursor-pointer hover:bg-gray-50">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <span className="mt-2 text-sm text-gray-600">Upload Image</span>
              <input 
                type="file" 
                name="image"
                onChange={handleImageChange}
                className="hidden"
                accept="image/*"
              />
            </label>
            {previewImage && (
              <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
                <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
          {errors.image && <p className="mt-1 text-sm text-red-500">{errors.image}</p>}
        </div>

        {/* Description */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="mt-8">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className={`w-full px-6 py-3 rounded-lg text-white font-medium ${
              loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
            } transition-colors`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating...
              </span>
            ) : 'Create Car'}
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default AddCar;