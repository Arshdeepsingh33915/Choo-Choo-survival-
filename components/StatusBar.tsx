
import React from 'react';

interface StatusBarProps {
  playerHealth: number;
  trainHealth: number;
  ammo: number;
  scrap: number;
  charlesDistance: number;
  charlesHealth: number;
  isEncounter: boolean;
}

const HealthBar: React.FC<{ value: number; label: string; color: string; isEncounter?: boolean }> = ({ value, label, color, isEncounter }) => (
  <div className="w-full">
    <div className="flex justify-between items-baseline mb-1">
      <span className={`text-sm font-bold uppercase tracking-wider ${isEncounter ? 'text-red-400' : 'text-gray-400'}`}>{label}</span>
      <span className={`text-lg font-bold ${isEncounter ? 'text-red-300' : 'text-white'}`}>{value}%</span>
    </div>
    <div className="w-full bg-gray-700 rounded-full h-4 border border-black">
      <div
        className={`${color} h-full rounded-full transition-all duration-500`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  </div>
);

const StatusBar: React.FC<StatusBarProps> = ({ playerHealth, trainHealth, ammo, scrap, charlesDistance, charlesHealth, isEncounter }) => {
  return (
    <header className="bg-gray-800 p-3 rounded-md border-2 border-gray-700 flex flex-col md:flex-row gap-4 justify-between items-center">
      <div className="w-full md:w-1/3 flex flex-col gap-2">
        <HealthBar value={playerHealth} label="You" color="bg-green-600" />
        <HealthBar value={trainHealth} label="Train" color="bg-sky-600" />
      </div>

      <div className="w-full md:w-1/3 flex justify-around items-center text-center px-4">
        <div className="text-center">
            <span className="text-3xl font-bold font-creepster text-yellow-400">{scrap}</span>
            <p className="text-sm text-gray-400 uppercase">Scrap</p>
        </div>
        <div className="text-center">
            <span className="text-3xl font-bold font-creepster text-red-500">{ammo}</span>
            <p className="text-sm text-gray-400 uppercase">Ammo</p>
        </div>
      </div>
      
      <div className="w-full md:w-1/3 flex flex-col gap-2 items-center">
        {isEncounter ? (
           <div className="w-full"><HealthBar value={Math.round(charlesHealth / 250 * 100)} label="Charles" color="bg-red-800" isEncounter/></div>
        ) : (
            <>
                <div className="text-sm text-gray-400 uppercase font-bold tracking-wider">Charles Distance</div>
                <div className="w-full bg-gray-700 rounded-full h-4 border border-black">
                    <div className="bg-red-600 h-full rounded-full text-center text-white text-xs font-bold transition-all duration-500" style={{ width: `${100-charlesDistance}%` }}>
                        {100-charlesDistance > 10 ? '!' : ''}
                    </div>
                </div>
            </>
        )}
      </div>
    </header>
  );
};

export default StatusBar;
