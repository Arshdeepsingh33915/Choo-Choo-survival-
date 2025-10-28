
import React from 'react';
import { GameEvent } from '../types';

interface EventDisplayProps {
  event: GameEvent | null;
  isLoading: boolean;
}

const EventDisplay: React.FC<EventDisplayProps> = ({ event, isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center text-gray-400 animate-pulse">
        <p className="text-2xl">A sense of dread washes over you...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="text-center text-gray-400">
        <p className="text-2xl">The tracks stretch endlessly into the oppressive fog.</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <p className="text-2xl md:text-3xl leading-relaxed text-gray-200" style={{ textShadow: '1px 1px 2px #000' }}>
        {event.description}
      </p>
    </div>
  );
};

export default EventDisplay;
