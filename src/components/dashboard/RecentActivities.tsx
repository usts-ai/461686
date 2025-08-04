import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiAlertCircle, FiMapPin, FiTool, FiUser } from 'react-icons/fi';

interface ActivityItemProps {
  type: 'created' | 'updated' | 'resolved' | 'assigned';
  user: string;
  target: string;
  time: string;
  location?: string;
}

const RecentActivities: React.FC = () => {
  const activities: ActivityItemProps[] = [
    {
      type: 'created',
      user: 'Thomas Durand',
      target: 'Panneau sens interdit',
      time: 'Il y a 10 minutes',
      location: 'Rue de la Paix, Paris'
    },
    {
      type: 'assigned',
      user: 'Sophie Martin',
      target: 'Feux tricolores en panne',
      time: 'Il y a 45 minutes',
      location: 'Boulevard Saint-Germain, Paris'
    },
    {
      type: 'updated',
      user: 'Marc Dupont',
      target: 'Marquage passage piéton',
      time: 'Il y a 1 heure',
      location: 'Avenue Victor Hugo, Paris'
    },
    {
      type: 'resolved',
      user: 'Julie Lemaire',
      target: 'Panneau stop manquant',
      time: 'Il y a 3 heures',
      location: 'Place de la Nation, Paris'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'created':
        return (
          <div className="p-2 rounded-full bg-blue-100 text-blue-600">
            <FiMapPin size={16} />
          </div>
        );
      case 'updated':
        return (
          <div className="p-2 rounded-full bg-amber-100 text-amber-600">
            <FiTool size={16} />
          </div>
        );
      case 'resolved':
        return (
          <div className="p-2 rounded-full bg-green-100 text-green-600">
            <FiCheck size={16} />
          </div>
        );
      case 'assigned':
        return (
          <div className="p-2 rounded-full bg-purple-100 text-purple-600">
            <FiUser size={16} />
          </div>
        );
      default:
        return (
          <div className="p-2 rounded-full bg-gray-100 text-gray-600">
            <FiAlertCircle size={16} />
          </div>
        );
    }
  };

  const getActivityText = (activity: ActivityItemProps) => {
    switch (activity.type) {
      case 'created':
        return (
          <>
            <span className="font-medium text-gray-900">{activity.user}</span>
            <span className="text-gray-600"> a signalé </span>
            <span className="font-medium text-gray-900">{activity.target}</span>
          </>
        );
      case 'updated':
        return (
          <>
            <span className="font-medium text-gray-900">{activity.user}</span>
            <span className="text-gray-600"> a mis à jour </span>
            <span className="font-medium text-gray-900">{activity.target}</span>
          </>
        );
      case 'resolved':
        return (
          <>
            <span className="font-medium text-gray-900">{activity.user}</span>
            <span className="text-gray-600"> a résolu </span>
            <span className="font-medium text-gray-900">{activity.target}</span>
          </>
        );
      case 'assigned':
        return (
          <>
            <span className="font-medium text-gray-900">{activity.user}</span>
            <span className="text-gray-600"> a été assigné(e) à </span>
            <span className="font-medium text-gray-900">{activity.target}</span>
          </>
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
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
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Activités récentes</h3>
      
      <motion.ul 
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {activities.map((activity, index) => (
          <motion.li 
            key={index}
            className="flex items-start space-x-3"
            variants={itemVariants}
            whileHover={{ x: 5 }}
          >
            {getActivityIcon(activity.type)}
            
            <div className="flex-1">
              <p className="text-sm">
                {getActivityText(activity)}
              </p>
              
              {activity.location && (
                <p className="text-xs text-gray-500 mt-1">
                  <span className="inline-flex items-center">
                    <FiMapPin size={12} className="mr-1" />
                    {activity.location}
                  </span>
                </p>
              )}
              
              <p className="text-xs text-gray-400 mt-1">
                {activity.time}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
      
      <motion.button
        className="w-full mt-6 py-2 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 font-medium transition-colors duration-200"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        Voir toutes les activités
      </motion.button>
    </motion.div>
  );
};

export default RecentActivities;
