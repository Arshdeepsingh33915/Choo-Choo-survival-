
import React from 'react';
import { GameEvent, LogEntry, Choice } from '../types';
import StatusBar from './StatusBar';
import EventDisplay from './EventDisplay';
import ActionPanel from './ActionPanel';
import LogPanel from './LogPanel';
import EncounterPanel from './EncounterPanel';
import { TRAIN_IMAGE_URL } from '../constants';

interface GameScreenProps {
  playerHealth: number;
  trainHealth: number;
  ammo: number;
  scrap: number;
  charlesDistance: number;
  charlesHealth: number;
  currentEvent: GameEvent | null;
  gameLog: LogEntry[];
  isLoading: boolean;
  isEncounter: boolean;
  onAction: (choice: Choice) => void;
  onEncounterAction: (action: 'attack' | 'repair' | 'flee') => void;
}

const GameScreen: React.FC<GameScreenProps> = (props) => {
  return (
    <div className="flex flex-col h-full p-2 md:p-4 bg-gray-900/50 text-gray-300">
      <StatusBar {...props} />

      <main className="flex-grow flex flex-col md:flex-row gap-4 mt-4 overflow-hidden">
        {/* Left Panel */}
        <div className="w-full md:w-3/5 h-full flex flex-col gap-4">
          <div className="h-1/2 md:h-2/5 rounded-md overflow-hidden border-2 border-gray-700 relative">
            <img src={TRAIN_IMAGE_URL} alt="Train interior view" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-black/50 p-4 flex items-center justify-center">
                {/* FIX: `isEncounter` is a prop and must be accessed via `props`. */}
                {props.isEncounter ? (
                    <EncounterPanel onAction={props.onEncounterAction} ammo={props.ammo} scrap={props.scrap} />
                ) : (
                    <EventDisplay event={props.currentEvent} isLoading={props.isLoading} />
                )}
            </div>
          </div>
          <div className="h-1/2 md:h-3/5 bg-gray-800 border-2 border-gray-700 rounded-md p-4 flex flex-col">
            <h2 className="text-xl text-red-500 font-creepster tracking-wider mb-2">Actions</h2>
            {/* FIX: `isEncounter` is a prop and must be accessed via `props`. */}
            {!props.isEncounter && <ActionPanel choices={props.currentEvent?.choices} onAction={props.onAction} isLoading={props.isLoading} scrap={props.scrap} ammo={props.ammo} />}
             {/* FIX: `isEncounter` is a prop and must be accessed via `props`. */}
             {props.isEncounter && <div className="flex-grow flex items-center justify-center text-gray-500">Actions disabled during encounter.</div>}
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full md:w-2/5 h-full bg-gray-800 border-2 border-gray-700 rounded-md p-4 flex flex-col overflow-hidden">
          <LogPanel logEntries={props.gameLog} />
        </div>
      </main>
    </div>
  );
};

export default GameScreen;
