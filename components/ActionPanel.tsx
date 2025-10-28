
import React from 'react';
import { Choice } from '../types';

interface ActionPanelProps {
  choices: Choice[] | undefined;
  onAction: (choice: Choice) => void;
  isLoading: boolean;
  scrap: number;
  ammo: number;
}

const ActionPanel: React.FC<ActionPanelProps> = ({ choices, onAction, isLoading, scrap, ammo }) => {
    
  if (isLoading || !choices) {
    return (
        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(2)].map((_, i) => (
                <div key={i} className="bg-gray-700 animate-pulse rounded-md"></div>
            ))}
        </div>
    );
  }

  const isChoiceDisabled = (choice: Choice): boolean => {
    if (isLoading) return true;
    if (choice.cost?.scrap && scrap < choice.cost.scrap) return true;
    if (choice.cost?.ammo && ammo < choice.cost.ammo) return true;
    return false;
  };

  return (
    <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
      {choices.map((choice, index) => {
        const disabled = isChoiceDisabled(choice);
        return (
            <button
            key={index}
            onClick={() => onAction(choice)}
            disabled={disabled}
            className={`w-full h-full text-left p-4 border-2 rounded-md transition-all duration-200 
                        ${disabled 
                            ? 'bg-gray-900 border-gray-700 text-gray-600 cursor-not-allowed' 
                            : 'bg-gray-700 border-red-800 hover:bg-red-900/50 hover:border-red-600'
                        }`}
            >
            <p className="text-lg font-bold text-gray-200">{choice.text}</p>
            {choice.cost && (
                <p className="text-sm text-yellow-400">
                    Cost: {choice.cost.scrap && `${choice.cost.scrap} Scrap`} {choice.cost.ammo && `${choice.cost.ammo} Ammo`}
                </p>
            )}
            </button>
        )
      })}
    </div>
  );
};

export default ActionPanel;
