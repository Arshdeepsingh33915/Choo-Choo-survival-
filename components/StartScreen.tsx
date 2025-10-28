
import React from 'react';
import { TRAIN_IMAGE_URL } from '../constants';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-black text-white p-8 text-center">
      <h1 className="text-7xl md:text-8xl font-creepster text-red-600 mb-2 tracking-wider" style={{ textShadow: '2px 2px 4px #000' }}>
        Choo-Choo Survival
      </h1>
      <p className="text-lg text-gray-400 max-w-2xl mb-6">
        The island is cursed. The fog is endless. And out there, in the dark, IT is hunting you. Keep your train running, scavenge what you can, and pray you're fast enough. Its whistle is a death sentence.
      </p>
      <div className="w-full max-w-lg h-48 my-4 rounded-lg overflow-hidden border-2 border-red-800">
        <img src={TRAIN_IMAGE_URL} alt="A lone train in a dark, foggy landscape" className="w-full h-full object-cover" />
      </div>
      <button
        onClick={onStart}
        className="mt-8 px-12 py-4 bg-red-800 text-white text-2xl font-bold uppercase tracking-widest rounded-md border-2 border-red-600 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/50 transition-all duration-300 transform hover:scale-105"
      >
        Start Your Engine
      </button>
    </div>
  );
};

export default StartScreen;
