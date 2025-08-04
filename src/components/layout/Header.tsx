import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiBell, FiUser, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 ${
          scrolled ? 'bg-white shadow-md' : 'bg-transparent'
        } transition-all duration-300 ease-in-out`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120 }}
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <svg className="h-10 w-10 text-[#007BFF] mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <motion.h1 
              className={`text-2xl font-bold ${scrolled ? 'text-[#007BFF]' : 'text-white'}`}
              whileHover={{ scale: 1.05 }}
            >
              SignaRoute
            </motion.h1>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {['Tableau de bord', 'Signalisations', 'Rapports', 'Configuration'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className={`text-base font-medium ${scrolled ? 'text-gray-700 hover:text-[#007BFF]' : 'text-white hover:text-[#40E0D0]'} transition-colors`}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <motion.div
              className={`p-2 rounded-full ${scrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'} cursor-pointer hidden md:block`}
              whileHover={{ scale: 1.1, backgroundColor: '#40E0D0' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <FiBell size={20} />
            </motion.div>
            <motion.div
              className={`p-2 rounded-full ${scrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'} cursor-pointer hidden md:block`}
              whileHover={{ scale: 1.1, backgroundColor: '#40E0D0' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <FiUser size={20} />
            </motion.div>
            <motion.button
              className={`p-2 rounded-md md:hidden ${scrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          className="fixed inset-0 bg-[#007BFF] z-40 pt-20"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-6 flex flex-col items-center">
            {['Tableau de bord', 'Signalisations', 'Rapports', 'Configuration'].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="text-white text-xl font-medium py-4 border-b border-white/20 w-full text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
            <div className="flex items-center justify-center space-x-6 mt-6">
              <motion.div
                className="p-3 rounded-full bg-white/20 text-white cursor-pointer"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
              >
                <FiBell size={24} />
              </motion.div>
              <motion.div
                className="p-3 rounded-full bg-white/20 text-white cursor-pointer"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
              >
                <FiUser size={24} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Header;
