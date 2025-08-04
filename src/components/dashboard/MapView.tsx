import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMaximize2, FiMinimize2, FiPlus, FiMinus, FiLayers } from 'react-icons/fi';

const MapView: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${
        isExpanded ? 'fixed top-4 left-4 right-4 bottom-4 z-50' : 'relative'
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      layout
    >
      <div className="p-6 pb-3">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold text-gray-800">Vue cartographique</h3>
          
          <motion.button
            className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isExpanded ? <FiMinimize2 size={16} /> : <FiMaximize2 size={16} />}
          </motion.button>
        </div>
        <p className="text-sm text-gray-500 mb-2">Visualisation des signalisations actives</p>
      </div>
      
      <div className="relative" style={{ height: isExpanded ? 'calc(100% - 90px)' : '320px' }}>
        <div className="absolute inset-0 bg-gray-100">
          {/* Carte stylisée simulée */}
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')`,
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }}
          >
            {/* Cercles indiquant des points d'incident */}
            <motion.div
              className="absolute top-[35%] left-[30%] w-4 h-4 bg-red-500 rounded-full shadow-lg"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: 1
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "loop" 
              }}
            >
              <span className="absolute top-0 left-0 w-full h-full bg-red-400 rounded-full animate-ping opacity-50"></span>
            </motion.div>
            
            <motion.div
              className="absolute top-[60%] left-[48%] w-4 h-4 bg-amber-500 rounded-full shadow-lg"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: 1
              }}
              transition={{ 
                duration: 3,
                delay: 0.5,
                repeat: Infinity,
                repeatType: "loop" 
              }}
            >
              <span className="absolute top-0 left-0 w-full h-full bg-amber-400 rounded-full animate-ping opacity-40"></span>
            </motion.div>
            
            <motion.div
              className="absolute top-[45%] left-[65%] w-4 h-4 bg-blue-500 rounded-full shadow-lg"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: 1
              }}
              transition={{ 
                duration: 2.5,
                delay: 1,
                repeat: Infinity,
                repeatType: "loop" 
              }}
            >
              <span className="absolute top-0 left-0 w-full h-full bg-blue-400 rounded-full animate-ping opacity-30"></span>
            </motion.div>

            <motion.div
              className="absolute top-[25%] left-[70%] w-4 h-4 bg-red-500 rounded-full shadow-lg"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: 1
              }}
              transition={{ 
                duration: 2,
                delay: 0.3,
                repeat: Infinity,
                repeatType: "loop" 
              }}
            >
              <span className="absolute top-0 left-0 w-full h-full bg-red-400 rounded-full animate-ping opacity-50"></span>
            </motion.div>
            
            <motion.div
              className="absolute top-[80%] left-[20%] w-4 h-4 bg-amber-500 rounded-full shadow-lg"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: 1
              }}
              transition={{ 
                duration: 3,
                delay: 1.2,
                repeat: Infinity,
                repeatType: "loop" 
              }}
            >
              <span className="absolute top-0 left-0 w-full h-full bg-amber-400 rounded-full animate-ping opacity-40"></span>
            </motion.div>

            {/* Commandes de la carte */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-md">
              <motion.button
                className="p-2 block hover:bg-gray-100 border-b border-gray-200"
                whileHover={{ backgroundColor: '#f0f0f0' }}
                whileTap={{ scale: 0.95 }}
              >
                <FiPlus size={20} />
              </motion.button>
              <motion.button
                className="p-2 block hover:bg-gray-100"
                whileHover={{ backgroundColor: '#f0f0f0' }}
                whileTap={{ scale: 0.95 }}
              >
                <FiMinus size={20} />
              </motion.button>
            </div>
            
            <div className="absolute bottom-4 right-4">
              <motion.button
                className="p-2 rounded-md bg-white shadow-md flex items-center space-x-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiLayers size={16} />
                <span className="text-sm font-medium">Calques</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4 flex justify-between items-center bg-gray-50">
        <div className="flex space-x-4">
          <span className="flex items-center text-xs">
            <span className="w-3 h-3 rounded-full bg-red-500 mr-1"></span>
            Haute priorité
          </span>
          <span className="flex items-center text-xs">
            <span className="w-3 h-3 rounded-full bg-amber-500 mr-1"></span>
            Priorité moyenne
          </span>
          <span className="flex items-center text-xs">
            <span className="w-3 h-3 rounded-full bg-blue-500 mr-1"></span>
            Basse priorité
          </span>
        </div>
        
        <div className="text-xs text-gray-500">
          15 signalisations actives
        </div>
      </div>
    </motion.div>
  );
};

export default MapView;
