import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  percentage?: number;
  isIncrease?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, percentage, isIncrease = true }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden"
      whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
          <p className="text-3xl font-bold text-gray-800 mb-2">{value}</p>
          
          {percentage !== undefined && (
            <div className="flex items-center">
              <span className={`text-xs font-medium ${isIncrease ? 'text-green-600' : 'text-red-600'}`}>
                {isIncrease ? '+' : '-'}{percentage}%
              </span>
              <span className="text-xs text-gray-400 ml-1">depuis le mois dernier</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
      </div>
      
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 mt-4"
        style={{ backgroundColor: color.split(' ')[0] }}  
      />
    </motion.div>
  );
};

export default StatCard;
