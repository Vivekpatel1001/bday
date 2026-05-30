'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const memories = [
  {
    id: 1,
    title: 'Childhood Memories',
    color: 'from-yellow-200 to-pink-200',
    description: 'All those beautiful moments that shaped you',
  },
  {
    id: 2,
    title: 'Our First Meet',
    color: 'from-purple-200 to-pink-300',
    description: 'The moment my heart knew it found home',
  },
  {
    id: 3,
    title: 'Happy Memories',
    color: 'from-blue-200 to-purple-200',
    description: 'Every smile, every laugh, every moment',
  },
  {
    id: 4,
    title: 'Our Bond',
    color: 'from-rose-200 to-pink-200',
    description: 'Through fights and making up, we grew stronger',
  },
];

export function MemoryCards() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const handleCardClick = (id: number) => {
    setActiveCard(id);
  };

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-800"
      >
        Our Beautiful Journey
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotateY: 10 }}
            onClick={() => handleCardClick(memory.id)}
            className="cursor-pointer"
          >
            <div
              className={`bg-gradient-to-br ${memory.color} rounded-2xl p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-sm border border-white/50`}
            >
              <div className="mb-4 h-16 w-16 rounded-2xl bg-white/70 shadow-inner" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {memory.title}
              </h3>
              <p className="text-gray-700 font-medium">{memory.description}</p>
              {activeCard === memory.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-sm text-gray-600 italic"
                >
                  You clicked this memory
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
