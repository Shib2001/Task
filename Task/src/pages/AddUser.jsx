import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiUser, FiMail, FiPhone, FiHome, FiCheck } from 'react-icons/fi';

const AddUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Get existing local users
      const existingUsers = JSON.parse(localStorage.getItem('localUsers') || '[]');
      
      // Create new user with unique ID
      const newUser = {
        id: Date.now(), // Simple unique ID
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: {
          name: formData.company
        },
        username: formData.email.split('@')[0], // Generate username from email
        website: `https://${formData.company.toLowerCase().replace(/\s+/g, '')}.com`,
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: {
            lat: '',
            lng: ''
          }
        }
      };

      // Add to local storage
      const updatedUsers = [...existingUsers, newUser];
      localStorage.setItem('localUsers', JSON.stringify(updatedUsers));

      // Show success message briefly
      setTimeout(() => {
        navigate('/');
      }, 1000);

    } catch (error) {
      console.error('Error adding user:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <motion.div 
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.div
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center bg-gray-800/80 backdrop-blur-sm text-emerald-400 hover:text-emerald-300 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-600/50 hover:border-emerald-500"
            >
              <FiArrowLeft className="w-5 h-5 mr-2" />
              <span className="font-semibold">Back to Users</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Form Card */}
        <motion.div 
          initial={{ y: 30, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-3xl mx-auto bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-700/50"
        >
          <div className="bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 px-8 py-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
                className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl"
              >
                <FiUser className="w-8 h-8" />
              </motion.div>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-3xl font-bold mb-3"
              >
                Add New User
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-emerald-100 text-lg"
              >
                Fill in the details below to add a new user
              </motion.p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
              >
                <label className="block text-sm font-semibold text-gray-200 mb-3 flex items-center">
                  <div className="w-6 h-6 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
                    <FiUser className="w-3 h-3 text-white" />
                  </div>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-emerald-500 focus:border-emerald-400 transition-all duration-300 bg-gray-700/60 backdrop-blur-sm text-white ${
                    errors.name ? 'border-red-400 ring-4 ring-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Enter full name"
                />
                {errors.name && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm mt-2 font-medium"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <label className="block text-sm font-semibold text-gray-200 mb-3 flex items-center">
                  <div className="w-6 h-6 bg-teal-500 rounded-lg flex items-center justify-center mr-3">
                    <FiMail className="w-3 h-3 text-white" />
                  </div>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-teal-500 focus:border-teal-400 transition-all duration-300 bg-gray-700/60 backdrop-blur-sm text-white ${
                    errors.email ? 'border-red-400 ring-4 ring-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Enter email address"
                />
                {errors.email && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm mt-2 font-medium"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </motion.div>

              {/* Phone Field */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
              >
                <label className="block text-sm font-semibold text-gray-200 mb-3 flex items-center">
                  <div className="w-6 h-6 bg-cyan-500 rounded-lg flex items-center justify-center mr-3">
                    <FiPhone className="w-3 h-3 text-white" />
                  </div>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-cyan-500 focus:border-cyan-400 transition-all duration-300 bg-gray-700/60 backdrop-blur-sm text-white ${
                    errors.phone ? 'border-red-400 ring-4 ring-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Enter phone number"
                />
                {errors.phone && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm mt-2 font-medium"
                  >
                    {errors.phone}
                  </motion.p>
                )}
              </motion.div>

              {/* Company Field */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                className="md:col-span-2"
              >
                <label className="block text-sm font-semibold text-gray-200 mb-3 flex items-center">
                  <div className="w-6 h-6 bg-indigo-500 rounded-lg flex items-center justify-center mr-3">
                    <FiHome className="w-3 h-3 text-white" />
                  </div>
                  Company Name *
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-indigo-500 focus:border-indigo-400 transition-all duration-300 bg-gray-700/60 backdrop-blur-sm text-white ${
                    errors.company ? 'border-red-400 ring-4 ring-red-500' : 'border-gray-600'
                  }`}
                  placeholder="Enter company name"
                />
                {errors.company && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm mt-2 font-medium"
                  >
                    {errors.company}
                  </motion.p>
                )}
              </motion.div>
            </div>

            {/* Submit Buttons */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 px-8 py-4 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
                >
                  Cancel
                </button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-emerald-300 disabled:to-teal-400 text-white px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center font-semibold shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Adding User...
                    </div>
                  ) : (
                    <>
                      <FiCheck className="w-5 h-5 mr-2" />
                      Add User
                    </>
                  )}
                </button>
              </motion.div>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AddUser;
