import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StatsOverview from '../components/dashboard/StatsOverview';
import Chart from '../components/ui/Chart';
import SignalisationList from '../components/dashboard/SignalisationList';
import MapView from '../components/dashboard/MapView';
import RecentActivities from '../components/dashboard/RecentActivities';
import { FiRefreshCw, FiDownload, FiFilter, FiGrid, FiList } from 'react-icons/fi';

const Dashboard: React.FC = () => {
  // Simuler un chargement au démarrage
  useEffect(() => {
    document.title = 'SignaRoute - Tableau de bord';
    
    // Animation du background au chargement de la page
    const mainElement = document.getElementById('main-content');
    if (mainElement) {
      mainElement.classList.add('bg-gradient-animated');
    }
  }, []);

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50 relative">
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1533470192478-9897d90d5246?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')",
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          filter: 'blur(80px)'
        }}
      />
      
      <Header />
      
      <div id="main-content" className="flex-grow pt-24 pb-8">
        <div className="container mx-auto px-4">
          {/* En-tête du tableau de bord */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <motion.div
              variants={titleVariants}
              initial="hidden"
              animate="visible"
            >
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Tableau de bord</h1>
              <p className="text-gray-600">Bienvenue dans votre application de gestion de signalisation routière</p>
            </motion.div>
            
            <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
              <motion.button
                className="px-4 py-2 bg-white shadow-sm rounded-lg text-gray-700 flex items-center hover:bg-gray-50 text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiRefreshCw className="mr-2" size={16} />
                Actualiser
              </motion.button>
              
              <motion.button
                className="px-4 py-2 bg-white shadow-sm rounded-lg text-gray-700 flex items-center hover:bg-gray-50 text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload className="mr-2" size={16} />
                Exporter
              </motion.button>
              
              <motion.button
                className="px-4 py-2 bg-white shadow-sm rounded-lg text-gray-700 flex items-center hover:bg-gray-50 text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiFilter className="mr-2" size={16} />
                Filtres
              </motion.button>
              
              <div className="flex rounded-lg overflow-hidden border border-gray-200">
                <motion.button
                  className="px-3 py-2 bg-[#007BFF] text-white flex items-center text-sm"
                  whileTap={{ scale: 0.97 }}
                >
                  <FiGrid size={16} />
                </motion.button>
                <motion.button
                  className="px-3 py-2 bg-white text-gray-700 flex items-center text-sm border-l border-gray-200"
                  whileTap={{ scale: 0.97 }}
                >
                  <FiList size={16} />
                </motion.button>
              </div>
            </div>
          </div>
          
          {/* Statistiques */}
          <StatsOverview />
          
          {/* Contenu principal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Chart 
                  title="Statistiques mensuelles" 
                  description="Nombre d'incidents signalés et résolus"
                />
              </motion.div>
              
              <motion.div 
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <SignalisationList />
              </motion.div>
            </div>
            
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <MapView />
              </motion.div>
              
              <motion.div 
                className="mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <RecentActivities />
              </motion.div>
            </div>
          </div>
          
          {/* Section d'aide */}
          <motion.div
            className="mt-10 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col md:flex-row items-center">
              <div className="p-8 md:w-2/3">
                <h3 className="text-2xl font-bold text-white mb-2">Besoin d'aide pour gérer vos signalisations ?</h3>
                <p className="text-blue-100 mb-6">Notre équipe de support est disponible pour vous aider avec toutes vos questions.</p>
                
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <motion.button
                    className="px-5 py-3 bg-white text-[#007BFF] font-medium rounded-lg hover:bg-blue-50 shadow-md"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contacter le support
                  </motion.button>
                  <motion.button
                    className="px-5 py-3 bg-transparent border border-white text-white font-medium rounded-lg hover:bg-white/10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Consulter la documentation
                  </motion.button>
                </div>
              </div>
              
              <div className="md:w-1/3 h-52 md:h-72 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581953532929-9cf79efe8d4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="Support client"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
      
      {/* Style pour l'animation du gradient */}
      <style jsx>{`
        .bg-gradient-animated {
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
        
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
