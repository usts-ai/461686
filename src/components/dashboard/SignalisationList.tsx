import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiCheckCircle, FiAlertCircle, FiClock, FiArrowRight } from 'react-icons/fi';

interface SignalisationItemProps {
  id: string;
  type: string;
  location: string;
  status: 'active' | 'pending' | 'resolved';
  createdAt: string;
  priority: 'high' | 'medium' | 'low';
}

const dummyData: SignalisationItemProps[] = [
  {
    id: 'SIG-2025-001',
    type: 'Panneau Stop endommagé',
    location: 'Avenue Charles de Gaulle, Paris',
    status: 'active',
    createdAt: '12 juin 2025',
    priority: 'high'
  },
  {
    id: 'SIG-2025-002',
    type: 'Feu tricolore en panne',
    location: 'Boulevard Haussmann, Paris',
    status: 'pending',
    createdAt: '14 juin 2025',
    priority: 'high'
  },
  {
    id: 'SIG-2025-003',
    type: 'Marquage au sol effacé',
    location: 'Rue de Rivoli, Paris',
    status: 'active',
    createdAt: '15 juin 2025',
    priority: 'medium'
  },
  {
    id: 'SIG-2025-004',
    type: 'Panneau direction illisible',
    location: 'Place de la Concorde, Paris',
    status: 'resolved',
    createdAt: '17 juin 2025',
    priority: 'low'
  },
  {
    id: 'SIG-2025-005',
    type: 'Feux clignotants défectueux',
    location: 'Avenue des Champs-Élysées, Paris',
    status: 'active',
    createdAt: '18 juin 2025',
    priority: 'medium'
  }
];

const SignalisationList: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const getFilteredData = () => {
    if (selectedFilter === 'all') return dummyData;
    return dummyData.filter(item => item.status === selectedFilter);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <FiAlertCircle className="text-red-500" />;
      case 'pending':
        return <FiClock className="text-amber-500" />;
      case 'resolved':
        return <FiCheckCircle className="text-green-500" />;
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800 font-medium">
            Haute
          </span>
        );
      case 'medium':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-800 font-medium">
            Moyenne
          </span>
        );
      case 'low':
        return (
          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 font-medium">
            Basse
          </span>
        );
      default:
        return null;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Signalisations à gérer</h3>
        
        <div className="flex space-x-2">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'active', label: 'Actifs' },
            { id: 'pending', label: 'En attente' },
            { id: 'resolved', label: 'Résolus' }
          ].map((filter) => (
            <motion.button
              key={filter.id}
              className={`px-3 py-1 text-xs font-medium rounded-md ${
                selectedFilter === filter.id
                  ? 'bg-[#007BFF] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.label}
            </motion.button>
          ))}
        </div>
      </div>

      <motion.div
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {getFilteredData().map((item) => (
          <motion.div
            key={item.id}
            className={`p-4 rounded-lg border border-gray-100 transition-all ${
              hoveredItem === item.id ? 'bg-gray-50 shadow-md' : 'bg-white'
            }`}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            variants={itemVariants}
            whileHover={{ scale: 1.01, x: 5 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <FiMapPin size={20} />
                </div>
                
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">{item.type}</span>
                    {getPriorityBadge(item.priority)}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center space-x-2 mt-1">
                    <span>{item.location}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span className="flex items-center">
                      {getStatusIcon(item.status)}
                      <span className="ml-1">
                        {item.status === 'active' && 'Actif'}
                        {item.status === 'pending' && 'En attente'}
                        {item.status === 'resolved' && 'Résolu'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-xs text-gray-500">Signalé le</div>
                  <div className="text-sm font-medium">{item.createdAt}</div>
                </div>
                
                <motion.button
                  className={`p-2 rounded-full ${
                    hoveredItem === item.id ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'
                  }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiArrowRight size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="mt-4 flex justify-center">
        <motion.button
          className="text-[#007BFF] font-medium text-sm flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir toutes les signalisations
          <FiArrowRight className="ml-1" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SignalisationList;
