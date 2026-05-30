'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { BirthdayBackdrop } from '@/components/birthday-decor';

interface MemoryCard {
  id: number;
  title: string;
  message: string;
  image: string;
}

const memories: MemoryCard[] = [
  { 
    id: 1, 
    title: 'Our Beginning', 
    message: 'Bharuch ma Shri K.J. Polytechnic ma Computer Engineering ni shuruaat sathe aapdi friendship ni pan shuruaat thai hati.\n\nAapdi friendship, support ane positive nature mate khub khub aabhar..', 
    image: '/user-photo4.jpeg' 
  },
  { 
    id: 2, 
    title: 'Train Safar', 
    message: 'Yaad che savar ni aapdi Bhilad wali train... \nJya thi aapdi roj ni vaato, hasya-majak ane yaado ni shuruaat thai hati. \n\nE train na safar e aapdi friendship ne ghano badho boost aapyo hato.\n\nAne kadach ej karan che ke aatla samay pachi pan aapdi friendship etli j majboot ane khas che.', 
    image: '/user-photo6.jpeg' 
  },
  { 
    id: 3, 
    title: 'Momos & Memories', 
    message: 'Ane pachhi aa divas pan khas hato... \n\nAa divse hu tara tya aavyo hato ane tu, hu, Uncle ane Aunty badha sathe momos khava gaya hata. \n\nNani nani memories ane aava moments na lidhe aapdi friendship divse divse vadhare strong thati gai.', 
    image: '/user-photo5.jpeg' 
  },
  { 
    id: 4, 
    title: 'Rajnish Sir nu Farewell', 
    message: 'Yaad che aapda Rajnish Sir nu farewell... \nJya aapde sauthi vadhare maja kari hati ane ghani badhi yaado banavi hati.', 
    image: '/user-photo7.jpg' 
  },
  { 
    id: 5, 
    title: 'Navratri at LVP', 
    message: 'Yaad che aapdi pehli Navratri LVP ma...\n\nJya aapde pehli vaar sathe Navratri enjoy kari hati.\n\nAne ha, e pizza 🍕ane waffles 🧇 pan kem bhulai? Garba vachche pet puja pan mast kari hati.\n\nDivase aapde etlu enjoy karyu hatu ke aaje pan e badhi yaado yaad aave to face par smile avi jai che.', 
    image: '/user-photo9.jpg' 
  },
  { 
    id: 6, 
    title: 'Project Making', 
    message: 'Yaad che jyare hu tara ghare aaviyo hato project banava mate...\n\nProject to ek bahanu hatu, pan e divas ni maja alag j hati.\n\nAapde sathe besi ne project pan banavyo hato ane vachche vachche Shanthusti na shakes 🥤 ni pan maja mani hati.\n\nKharekhar, aava moments j friendship ne vadhare khas ane majboot banave che. 🤝❤️', 
    image: '/user-photo8.jpg' 
  },
  { 
    id: 7, 
    title: 'Smart Dustbin Project', 
    message: 'Aapdo IOT no project to yaad j hase...\n\nSmart Dustbin project, jena par aapde ketli mehnat kari hati ane ketla divso sudhi sathe besi ne kaam karyu hatu.\n\nAapde aa project mate 3rd Prize jitiyo hato.\n\nAne vacche vadi prerna don ne to tu odakhti j hasee', 
    image: '/user-photo10.jpg' 
  },
  { 
    id: 8, 
    title: 'Pehli Salary', 
    message: 'yaad che Sonuu, jyare mari pehli salary aavi hati...\n\nAne Patterns ma on mane savthi vadhare encourage and aagad pn tari support thi j aaviyo hato\n\nAne ha, La Pino\'z na pizza pan kem bhulai?', 
    image: '/user-photo11.jpeg' 
  },
  { 
    id: 9, 
    title: 'New Year Nasto', 
    message: 'Yaad che aapdo New Year no e savar no nasto...\n\nJyare aapde savare Cafe Bengaluru ma dosa khava gaya hata.', 
    image: '/user-photo12.jpeg' 
  }
];

interface BestMemoriesProps {
  onAllCardsClicked?: () => void;
  onProgressChange?: (allClicked: boolean) => void;
}

export function BestMemories({ onAllCardsClicked, onProgressChange }: BestMemoriesProps) {
  const [clickedCards, setClickedCards] = useState<Set<number>>(new Set());
  const [selectedMemory, setSelectedMemory] = useState<MemoryCard | null>(null);

  useEffect(() => {
    const allClicked = clickedCards.size === memories.length;
    onProgressChange?.(allClicked);
    
    // Only call onAllCardsClicked once when the last item is clicked
    if (allClicked && clickedCards.size > 0) {
      const timeout = setTimeout(() => onAllCardsClicked?.(), 350);
      return () => clearTimeout(timeout);
    }
  }, [clickedCards.size, onProgressChange, onAllCardsClicked]);

  const handleCardClick = (memory: MemoryCard) => {
    setSelectedMemory(memory);

    setClickedCards((current) => {
      const next = new Set(current);
      next.add(memory.id);
      return next;
    });
  };

  return (
    <BirthdayBackdrop className="py-24 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className="text-center mb-12 md:mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-4">
          Our Best Memories
        </h1>
        <p className="text-lg md:text-xl text-pink-500 font-light italic">
          Click every photo to unlock your gifts.
        </p>
        <p className="mt-3 text-sm md:text-base text-gray-600">
          {clickedCards.size} of {memories.length} photos opened
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center"
        >
          {memories.map((memory, index) => {
            const isClicked = clickedCards.has(memory.id);

            return (
              <motion.button
                type="button"
                key={memory.id}
                initial={{ opacity: 0, y: 42, rotate: index % 2 === 0 ? -4 : 4 }}
                animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -2 : 2 }}
                transition={{ delay: index * 0.05, duration: 0.55, type: 'spring', stiffness: 110 }}
                whileHover={{ rotate: 0, y: -8, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.22)' }}
                onClick={() => handleCardClick(memory)}
                className="relative w-full sm:w-80 h-auto min-h-[32rem] flex flex-col bg-white shadow-2xl transition-all cursor-pointer overflow-hidden border-[10px] border-white text-left group"
              >
                <div className="relative h-[24rem] shrink-0 bg-pink-50 overflow-hidden">
                  <Image src={memory.image} alt={memory.title} fill className="object-contain group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 640px) 100vw, 24rem" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
                  {isClicked && (
                    <div className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full bg-white text-pink-600 flex items-center justify-center shadow-lg">
                      <Check className="h-5 w-5" />
                    </div>
                  )}
                </div>

                <div className="p-4 bg-white flex-grow">
                  <h3 className="text-lg md:text-xl font-bold text-pink-600 mb-2">{memory.title}</h3>
                  <p className="text-sm md:text-[0.95rem] text-gray-600 font-medium italic whitespace-pre-wrap leading-relaxed">{memory.message}</p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.88, y: 30 }}
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute right-3 top-3 z-10 h-10 w-10 rounded-full bg-white/90 text-gray-800 flex items-center justify-center shadow"
                aria-label="Close photo"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative w-full h-[60vh] max-h-[600px] bg-pink-50">
                <Image src={selectedMemory.image} alt={selectedMemory.title} fill className="object-contain" sizes="100vw" />
              </div>
              <div className="p-5 md:p-6 bg-white">
                <h2 className="text-2xl font-bold text-pink-600">{selectedMemory.title}</h2>
                <p className="mt-2 text-gray-600">{selectedMemory.message}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BirthdayBackdrop>
  );
}
