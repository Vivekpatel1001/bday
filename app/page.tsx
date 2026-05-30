'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BirthdayMusic } from '@/components/birthday-music';
import { BirthdayButton } from '@/components/birthday-button';
import { BestMemories } from '@/components/best-memories';
import { CakeCandlesPage } from '@/components/cake-candles-page';
import { CameraPage } from '@/components/camera-page';
import { ConfettiOnMove } from '@/components/confetti-on-move';
import { CrownPage } from '@/components/crown-page';
import { FinalMessage } from '@/components/final-message';
import { GiftBox } from '@/components/gift-box';
import { HeroAnimation } from '@/components/hero-animation';
import { PasscodePage } from '@/components/passcode-page';
import { VerificationPage } from '@/components/verification-page';
import { WishesPage } from '@/components/wishes-page';

type Stage =
  | 'verification'
  | 'wishes'
  | 'passcode'
  | 'crown'
  | 'camera'
  | 'cake'
  | 'hero'
  | 'memories'
  | 'gifts'
  | 'final';

export default function Page() {
  const [stage, setStage] = useState<Stage>('verification');
  const [allMemoriesClicked, setAllMemoriesClicked] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const goToStage = (nextStage: Stage) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStage(nextStage);
  };

  return (
    <main className="w-full overflow-x-hidden">
      <ConfettiOnMove />
      <BirthdayMusic playing={musicPlaying} />

      {stage === 'verification' && (
        <VerificationPage onYes={() => goToStage('passcode')} onNo={() => goToStage('wishes')} />
      )}

      {stage === 'wishes' && <WishesPage onGoBack={() => goToStage('verification')} />}

      {stage === 'passcode' && (
        <PasscodePage
          onSuccess={() => {
            goToStage('crown');
          }}
        />
      )}

      {stage === 'crown' && (
        <CrownPage
          onContinue={() => {
            setMusicPlaying(true);
            goToStage('cake');
          }}
        />
      )}

      {stage === 'cake' && <CakeCandlesPage onContinue={() => goToStage('camera')} />}

      {stage === 'camera' && <CameraPage onContinue={() => goToStage('hero')} />}

      {stage === 'hero' && (
        <div>
          <HeroAnimation />
          <div className="flex justify-center px-4 py-16 bg-[#ffe7f1]">
            <BirthdayButton onClick={() => goToStage('memories')} />
          </div>
        </div>
      )}

      {stage === 'memories' && (
        <div className="bg-gradient-to-b from-pink-50 to-purple-50">
          <BestMemories
            onAllCardsClicked={() => setAllMemoriesClicked(true)}
            onProgressChange={(done) => setAllMemoriesClicked(done)}
          />

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="px-6 py-12 max-w-5xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600 leading-snug md:leading-tight">
              &quot;Aa to just aapdi normal memories che bss aavij rite aapdi friendship hamesha aagad vadhti rehh and bond pn bavj vadhare strong thai&quot;
            </h2>
          </motion.div>

          <div className="flex justify-center px-4 pb-20">
            <button
              onClick={() => goToStage('gifts')}
              disabled={!allMemoriesClicked}
              className={`px-8 py-4 rounded-full text-lg md:text-xl font-bold shadow-lg transition-all ${
                allMemoriesClicked
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl cursor-pointer'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed opacity-50'
              }`}
            >
              Open Your Surprise Gifts
            </button>
          </div>
        </div>
      )}

      {stage === 'gifts' && <GiftBox onComplete={() => goToStage('final')} />}

      {stage === 'final' && (
        <FinalMessage personalMessage={`Once Again happiest birthday to dear sonuu Wishing you a many many happy returns of the day!!\n\nso maro message ej che ke thank you so much for everything like aapde bharuch ma ek ajaniya vyakti tarike madiya hata and aaje aapde banne etle sara friends che and taro support and taru guidance je che te mane bavj helpful rahiyu che becuase te j mane ek proper vyakti banaviyo becuase pehla mane etli badhi kai khbr nati padti ke koni sathe kai rite vaat karvani and kai rite bolvanu but aaje mane etlo confidence che ke hu koi pn vyakti sathe sari rite vaat kari saku and mari ek alag j peronality pade che and sacche mane badlavo pure puro shrest tane j jai che haji kehva mate to etlu badhu che ke aapdi dosti pr aakho ek granth lakhai pn hu etlu j kehva mangis ke tari birthday pr badhi j wishes puri thai and tu hamesha happy rahe. And once again thank you so much for everything.\n\nand Once again wishing you a very very happy and best birthday to you Sonuu!!`} />
      )}
    </main>
  );
}
