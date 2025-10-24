import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiUser,
  FiMail,
  FiPhone,
  FiHome,
  FiMapPin,
  FiGlobe,
} from "react-icons/fi";
import { fetchUserById } from "../services/api";

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        const userData = await fetchUserById(id);
        setUser(userData);
      } catch (err) {
        setError("Failed to load user details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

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

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500 text-xl">User not found</div>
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
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.div whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/"
              className="inline-flex items-center bg-gray-800/80 backdrop-blur-sm text-indigo-400 hover:text-indigo-300 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-600/50 hover:border-indigo-500"
            >
              <FiArrowLeft className="w-5 h-5 mr-2" />
              <span className="font-semibold">Back to Users</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-4xl mx-auto bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-700/50"
        >
          <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 px-8 py-16 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative flex flex-col md:flex-row items-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
                className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mr-6 mb-4 md:mb-0 shadow-2xl"
              >
                <FiUser className="w-12 h-12" />
              </motion.div>
              <div className="text-center md:text-left">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="text-4xl font-bold mb-2"
                >
                  {user.name}
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="text-indigo-100 text-xl"
                >
                  @{user.username}
                </motion.p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center mr-3">
                    <FiMail className="w-4 h-4 text-white" />
                  </div>
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-gray-700 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm"
                  >
                    <FiMail className="w-5 h-5 mr-4 text-indigo-500" />
                    <span className="font-medium">{user.email}</span>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-gray-700 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm"
                  >
                    <FiPhone className="w-5 h-5 mr-4 text-indigo-500" />
                    <span className="font-medium">{user.phone}</span>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-gray-700 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm"
                  >
                    <FiGlobe className="w-5 h-5 mr-4 text-indigo-500" />
                    <span className="font-medium">{user.website}</span>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                    <FiHome className="w-4 h-4 text-white" />
                  </div>
                  Company Information
                </h3>

                <div className="space-y-4">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center text-gray-700 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm"
                  >
                    <FiHome className="w-5 h-5 mr-4 text-purple-500" />
                    <span className="font-medium">{user.company?.name}</span>
                  </motion.div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                    <p className="font-semibold text-gray-700 mb-2">
                      Catchphrase:
                    </p>
                    <p className="text-sm italic text-gray-600">
                      "{user.company?.catchPhrase}"
                    </p>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                    <p className="font-semibold text-gray-700 mb-2">
                      Business:
                    </p>
                    <p className="text-sm text-gray-600">{user.company?.bs}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="mt-8 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center mr-3">
                  <FiMapPin className="w-4 h-4 text-white" />
                </div>
                Address Information
              </h3>
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start text-gray-700 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm"
              >
                <FiMapPin className="w-5 h-5 mr-4 text-cyan-500 mt-1" />
                <div>
                  <p className="font-medium">
                    {user.address?.street}, {user.address?.suite}
                  </p>
                  <p className="text-gray-600">
                    {user.address?.city}, {user.address?.zipcode}
                  </p>
                  <p className="text-sm text-gray-500">
                    Coordinates: {user.address?.geo?.lat},{" "}
                    {user.address?.geo?.lng}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default UserDetails;
