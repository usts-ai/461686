import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiClock, FiCheckCircle, FiCalendar } from 'react-icons/fi';
import StatCard from '../ui/StatCard';

const StatsOverview: React.FC = () => {
  const statsData = [
    {
      title: 'Signalisations actives',
      value: '42',
      icon: <FiAlertCircle size={24} className="text-white" />,
      color: 'bg-red-500 text-white',
      percentage: 12,
      isIncrease: true
    },
    {
      title: 'En attente',
      value: '23',
      icon: <FiClock size={24} className="text-white" />,
      color: 'bg-amber-500 text-white',
      percentage: 5,
      isIncrease: false
    },
    {
      title: 'Résolues ce mois',
      value: '156',
      icon: <FiCheckCircle size={24} className="text-white" />,
      color: 'bg-green-500 text-white',
      percentage: 24,
      isIncrease: true
    },
    {
      title: 'Inspections planifiées',
      value: '28',
      icon: <FiCalendar size={24} className="text-white" />,
      color: 'bg-blue-500 text-white',
      percentage: 8,
      isIncrease: true
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * index }}
        >
          <StatCard
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            percentage={stat.percentage}
            isIncrease={stat.isIncrease}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default StatsOverview;
