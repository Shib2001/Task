import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiPlus, FiUser } from 'react-icons/fi';
import { fetchUsers } from '../services/api';
import Carousel from '../components/Carousel';
import TestimonialCarousel from '../components/TestimonialCarousel';

const Home = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const testimonials = [
    {
      text: "This user management system has revolutionized how we handle our team. The interface is intuitive and the features are exactly what we needed.",
      author: "Sarah Johnson",
      position: "HR Director",
      rating: 5
    },
    {
      text: "The dark theme is perfect for our development team. We can work comfortably for hours without eye strain. Highly recommended!",
      author: "Mike Chen",
      position: "Lead Developer",
      rating: 5
    },
    {
      text: "Outstanding performance and beautiful design. The carousel feature makes it easy to showcase our team members effectively.",
      author: "Emily Rodriguez",
      position: "Product Manager",
      rating: 5
    },
    {
      text: "The search functionality is incredibly fast and accurate. It saves us so much time when looking up user information.",
      author: "David Kim",
      position: "Operations Manager",
      rating: 4
    }
  ];

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const apiUsers = await fetchUsers();
        const localUsers = JSON.parse(localStorage.getItem('localUsers') || '[]');
        setUsers([...apiUsers, ...localUsers]);
        setFilteredUsers([...apiUsers, ...localUsers]);
      } catch (err) {
        setError('Failed to load users');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="container mx-auto px-4 py-8">
        
        <motion.div 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center mb-12"
        >
          <div>
            <motion.h1 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2"
            >
              User Management Dashboard
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-gray-300 text-lg"
            >
              Manage and explore your user base
            </motion.p>
          </div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/add-user"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <FiPlus className="w-5 h-5" />
              <span className="font-semibold">Add New User</span>
            </Link>
          </motion.div>
        </motion.div>

        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Featured Users</h2>
            <p className="text-gray-400">Discover our amazing team members</p>
          </div>
          <Carousel 
            items={users.slice(0, 5)} // Show first 5 users in carousel
            autoPlay={true}
            interval={4000}
          />
        </motion.div>

      
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">What Our Users Say</h2>
            <p className="text-gray-400">Hear from our satisfied customers</p>
          </div>
          <TestimonialCarousel 
            testimonials={testimonials}
            autoPlay={true}
            interval={5000}
          />
        </motion.div>

      
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mb-12"
        >
          <div className="relative max-w-lg mx-auto">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-gray-800/80 backdrop-blur-sm border-2 border-gray-600 rounded-2xl focus:ring-4 focus:ring-indigo-500 focus:border-indigo-400 transition-all duration-300 shadow-lg hover:shadow-xl placeholder-gray-400 text-white"
            />
          </div>
        </motion.div>

        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ y: 30, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ 
                y: -8, 
                scale: 1.03,
                transition: { duration: 0.2 }
              }}
              className="group bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 border border-gray-700/50 hover:border-indigo-500/50"
            >
              <div className="flex items-center mb-6">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center mr-4 shadow-lg"
                  whileHover={{ rotate: 5 }}
                >
                  <FiUser className="w-7 h-7 text-white" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{user.name}</h3>
                  <p className="text-gray-300 text-sm">{user.email}</p>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-300">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full mr-3"></div>
                  <span className="font-medium">Phone:</span>
                  <span className="ml-2">{user.phone}</span>
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  <span className="font-medium">Company:</span>
                  <span className="ml-2">{user.company?.name || 'N/A'}</span>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={`/user/${user.id}`}
                  className="block w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-center py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
                >
                  View Details
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {filteredUsers.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiSearch className="w-12 h-12 text-indigo-400" />
            </div>
            <p className="text-gray-300 text-xl font-medium">No users found matching your search.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Home;
