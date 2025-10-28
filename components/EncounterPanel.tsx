
import React from 'react';

interface EncounterPanelProps {
  onAction: (action: 'attack' | 'repair' | 'flee') => void;
  ammo: number;
  scrap: number;
}

const EncounterPanel: React.FC<EncounterPanelProps> = ({ onAction, ammo, scrap }) => {
  return (
    <div className="text-center w-full flex flex-col items-center">
      <h2 className="text-5xl font-creepster text-red-600 mb-4 animate-pulse">! ENCOUNTER !</h2>
      <p className="text-lg text-gray-300 mb-6">Charles bursts from the fog! React quickly!</p>
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
        <button
          onClick={() => onAction('attack')}
          disabled={ammo < 5}
          className="flex-1 p-3 bg-red-800 text-white font-bold rounded border-2 border-red-600 disabled:bg-gray-600 disabled:border-gray-500 disabled:text-gray-400 hover:enabled:bg-red-700 transition-colors"
        >
          ATTACK (5 Ammo)
        </button>
        <button
          onClick={() => onAction('repair')}
          disabled={scrap < 10}
          className="flex-1 p-3 bg-sky-800 text-white font-bold rounded border-2 border-sky-600 disabled:bg-gray-600 disabled:border-gray-500 disabled:text-gray-400 hover:enabled:bg-sky-700 transition-colors"
        >
          REPAIR (10 Scrap)
        </button>
        <button
          onClick={() => onAction('flee')}
          className="flex-1 p-3 bg-yellow-800 text-white font-bold rounded border-2 border-yellow-600 hover:bg-yellow-700 transition-colors"
        >
          FLEE
        </button>
      </div>
    </div>
  );
};

export default EncounterPanel;
