import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import { motion } from 'framer-motion';
import { addPost } from '../../services/editorService';

const AddPost = ({ currentUser }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const carTypes = ["SUV", "Sedan", "Hatchback", "Truck", "Coupe", "Convertible", "Minivan", "Wagon"];
  const variants = ["lower", "mid", "higher"];
  const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
  const transmissions = ["Manual", "Automatic"];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

//   const onSubmit = async (data) => {


//     console.log("Data Before Adding Post:", data.image[0]);
//     if (!data.image || !data.image[0]) {
//       setError("Image is required");
//       return;
//     }

//     setIsSubmitting(true);
//     setError(null);

//     try {
//       const formData = new FormData();
//       formData.append('image', data.image[0].name);
      
//       Object.keys(data).forEach(key => {
//         if (key !== 'image') {
//           formData.append(key, data[key]);
//         }
//       });
// console.log("Form Data Before Adding Post:", formData);
//       const response = await addPost(formData);
//       console.log("Response After adding post:", response);

//       if (response.status === 201) {
//         setSuccess(true);
//         reset();
//         setImagePreview(null);
//         setTimeout(() => setSuccess(false), 3000);
//       }
//     } catch (err) {
//       console.error("Error creating post:", err);
//       setError(err.response?.data?.message || "Failed to create post");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };


const onSubmit = async (data) => {
  console.log("Data Before Adding Post:", data.image[0]);
  
  if (!data.image || !data.image[0]) {
    setError("Image is required");
    return;
  }

  setIsSubmitting(true);
  setError(null);

  try {
    const formData = new FormData();
    // Append the actual file object, not just the name
    formData.append('image', data.image[0]);  // Changed from data.image[0].name to data.image[0]
    
    // Append other form data
    Object.keys(data).forEach(key => {
      if (key !== 'image') {
        formData.append(key, data[key]);
      }
    });

    console.log("Form Data Before Adding Post:", formData);
    
    // For debugging - log all form data entries
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    const response = await addPost(formData);
    console.log("Response After adding post:", response);

    if (response.status === 201) {
      setSuccess(true);
      reset();
      setImagePreview(null);
      setTimeout(() => setSuccess(false), 3000);
    }
  } catch (err) {
    console.error("Error creating post:", err);
    setError(err.response?.data?.message || "Failed to create post");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto p-6"
    >
      <motion.div
        whileHover={{ scale: 1.005 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6">
          <motion.h2 
            whileHover={{ x: 2 }}
            className="text-2xl font-bold text-white"
          >
            Create New Car Listing
          </motion.h2>
          <motion.p 
            whileHover={{ x: 2 }}
            className="text-blue-100 mt-1"
          >
            Fill in the details of the car you want to list
          </motion.p>
        </div>

        {/* Form Container */}
        <div className="p-6 md:p-8">
          {/* Status Messages */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded cursor-pointer"
              onClick={() => setError(null)}
            >
              <p>{error}</p>
            </motion.div>
          )}
          
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded cursor-pointer"
            >
              <p>Post created successfully!</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Car Image <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.01, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                  whileTap={{ scale: 0.99 }}
                  className="relative border-2 border-dashed border-gray-300 rounded-lg p-4 w-full md:w-1/2 cursor-pointer transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/20"
                >
                  <input
                    type="file"
                    accept="image/*"
                    {...register("image", { required: "Image is required" })}
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    <svg className="w-10 h-10 text-gray-400 mb-2 hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm text-gray-600 transition-colors hover:text-blue-600">
                      <span className="font-medium text-blue-600 hover:text-blue-700">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 transition-colors hover:text-blue-500">PNG, JPG up to 5MB</p>
                  </motion.div>
                </motion.div>
                {imagePreview && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.02 }}
                    className="w-full md:w-1/2"
                  >
                    <div className="relative h-48 rounded-lg overflow-hidden border border-gray-200 hover:border-blue-400 transition-all">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        type="button"
                        onClick={() => setImagePreview(null)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </div>
              {errors.image && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-sm text-red-600"
                >
                  {errors.image.message}
                </motion.p>
              )}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: 'name', label: 'Car Name', type: 'text' },
                { name: 'model', label: 'Model', type: 'text' },
                { name: 'brand', label: 'Brand', type: 'text' },
                { 
                  name: 'budget', 
                  label: 'Budget (₹)', 
                  type: 'number',
                  extra: (
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                  )
                }
              ].map((field) => (
                <motion.div
                  key={field.name}
                  whileHover={{ y: -2 }}
                  className="relative"
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label} <span className="text-red-500">*</span>
                  </label>
                  {field.extra}
                  <input
                    type={field.type}
                    {...register(field.name, { 
                      required: `${field.label} is required`,
                      ...(field.name === 'budget' && { 
                        min: { value: 100000, message: "Minimum budget is ₹1,00,000" } 
                      })
                    })}
                    className={`w-full ${field.name === 'budget' ? 'pl-8' : 'pl-4'} pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-blue-400 hover:shadow-sm`}
                  />
                  {errors[field.name] && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-1 text-sm text-red-600"
                    >
                      {errors[field.name].message}
                    </motion.p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: 'carType', label: 'Car Type', options: carTypes },
                { name: 'variant', label: 'Variant', options: variants, format: (val) => val.charAt(0).toUpperCase() + val.slice(1) },
                { name: 'fuelType', label: 'Fuel Type', options: fuelTypes },
                { name: 'transmission', label: 'Transmission', options: transmissions }
              ].map((field) => (
                <motion.div
                  key={field.name}
                  whileHover={{ y: -2 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label} <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register(field.name, { required: `${field.label} is required` })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all hover:border-blue-400 hover:shadow-sm appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWNoZXZyb24tZG93biI+PHBhdGggZD0ibTYgOSA2IDYgNi02Ii8+PC9zdmc+')] bg-no-repeat bg-[right_0.75rem_center] bg-[length:1.25rem]"
                  >
                    <option value="">Select {field.name.toLowerCase()}</option>
                    {field.options.map(option => (
                      <option key={option} value={option}>
                        {field.format ? field.format(option) : option}
                      </option>
                    ))}
                  </select>
                  {errors[field.name] && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-1 text-sm text-red-600"
                    >
                      {errors[field.name].message}
                    </motion.p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium py-3 px-6 rounded-lg shadow-md transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <motion.span 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex items-center justify-center"
                  >
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Post...
                  </motion.span>
                ) : (
                  <motion.span
                    whileHover={{ x: 1 }}
                  >
                    Create Post
                  </motion.span>
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AddPost;