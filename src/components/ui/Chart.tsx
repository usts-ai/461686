import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  title: string;
  description?: string;
}

const Chart: React.FC<ChartProps> = ({ title, description }) => {
  // Points pour le graphique
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Génération de données de test
  useEffect(() => {
    const generatePoints = () => {
      const newPoints = [];
      for (let i = 0; i < 12; i++) {
        newPoints.push({
          x: i,
          y: Math.floor(Math.random() * 80) + 20
        });
      }
      setPoints(newPoints);
    };

    generatePoints();
  }, []);

  // Dimensions du graphique
  const width = 600;
  const height = 200;
  const padding = 40;
  
  // Fonction pour calculer les points du SVG
  const calculatePoints = () => {
    if (!points.length) return '';
    
    const maxY = Math.max(...points.map(p => p.y));
    const minY = Math.min(...points.map(p => p.y));
    
    return points
      .map((point, i) => {
        const x = (point.x / (points.length - 1)) * (width - 2 * padding) + padding;
        const y = height - padding - ((point.y - minY) / (maxY - minY)) * (height - 2 * padding);
        return `${x},${y}`;
      })
      .join(' ');
  };
  
  // Les mois pour l'axe X
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];
  
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 w-full"
      whileHover={{ boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          {description && (
            <p className="text-sm text-gray-500">{description}</p>
          )}
        </div>
        
        <div className="flex space-x-2">
          {['1J', '7J', '1M', '3M', '1A'].map((period, idx) => (
            <motion.button
              key={idx}
              className={`px-3 py-1 text-xs font-medium rounded-md ${
                idx === 4 ? 'bg-[#007BFF] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {period}
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className="relative" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          {/* Lignes horizontales */}
          {[0, 1, 2, 3, 4].map((i) => {
            const y = padding + i * (height - 2 * padding) / 4;
            return (
              <line
                key={i}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#f0f0f0"
                strokeWidth="1"
              />
            );
          })}

          {/* Lignes verticales et étiquettes des mois */}
          {points.map((_, i) => {
            const x = padding + i * (width - 2 * padding) / (points.length - 1);
            return (
              <React.Fragment key={i}>
                <line
                  x1={x}
                  y1={padding}
                  x2={x}
                  y2={height - padding}
                  stroke="#f0f0f0"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#888"
                >
                  {months[i % 12]}
                </text>
              </React.Fragment>
            );
          })}

          {/* Courbe de données */}
          <polyline
            fill="none"
            stroke="#007BFF"
            strokeWidth="3"
            points={calculatePoints()}
          />
          
          {/* Remplissage sous la courbe */}
          <path
            d={`${calculatePoints()} ${width - padding},${height - padding} ${padding},${height - padding}`}
            fill="url(#gradientBg)"
            opacity="0.2"
          />
          
          {/* Dégradé */}
          <defs>
            <linearGradient id="gradientBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#007BFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#007BFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Points avec effet hover */}
          {points.map((point, i) => {
            const x = (point.x / (points.length - 1)) * (width - 2 * padding) + padding;
            const maxY = Math.max(...points.map(p => p.y));
            const minY = Math.min(...points.map(p => p.y));
            const y = height - padding - ((point.y - minY) / (maxY - minY)) * (height - 2 * padding);
            
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r={hoveredIndex === i ? 6 : 3}
                  fill={hoveredIndex === i ? "#007BFF" : "white"}
                  stroke="#007BFF"
                  strokeWidth="2"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ cursor: 'pointer' }}
                />
                
                {hoveredIndex === i && (
                  <g>
                    <rect
                      x={x - 30}
                      y={y - 40}
                      width="60"
                      height="30"
                      rx="4"
                      fill="#333"
                      opacity="0.9"
                    />
                    <text
                      x={x}
                      y={y - 20}
                      textAnchor="middle"
                      fontSize="12"
                      fill="white"
                    >
                      {point.y}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <div>Incidents résolus</div>
        <div>+24% ce mois-ci</div>
      </div>
    </motion.div>
  );
};

export default Chart;
