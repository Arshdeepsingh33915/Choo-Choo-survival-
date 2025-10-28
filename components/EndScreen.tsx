
import React from 'react';

interface EndScreenProps {
  victory: boolean;
  onRestart: () => void;
}

const EndScreen: React.FC<EndScreenProps> = ({ victory, onRestart }) => {
  const title = victory ? "You Survived" : "Game Over";
  const message = victory
    ? "The monster is scrap. The island is quiet. You've earned a moment of peace... but the silence is somehow just as unsettling."
    : "The screech of metal is the last thing you hear. The darkness, and Charles, have claimed you.";

  return (
    <div className="flex flex-col items-center justify-center h-full bg-black text-white p-8 text-center">
      <h1 className={`text-8xl font-creepster mb-4 tracking-wider ${victory ? 'text-green-500' : 'text-red-700'}`}>
        {title}
      </h1>
      <p className="text-lg text-gray-400 max-w-xl mb-8">
        {message}
      </p>
      <button
        onClick={onRestart}
        className="mt-8 px-12 py-4 bg-gray-700 text-white text-2xl font-bold uppercase tracking-widest rounded-md border-2 border-gray-500 hover:bg-gray-600 transition-all duration-300"
      >
        Play Again
      </button>
    </div>
  );
};

export default EndScreen;
