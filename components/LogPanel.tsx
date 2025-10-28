
import React, { useRef, useEffect } from 'react';
import { LogEntry } from '../types';

interface LogPanelProps {
  logEntries: LogEntry[];
}

const LogPanel: React.FC<LogPanelProps> = ({ logEntries }) => {
    const logContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = 0;
        }
    }, [logEntries]);

    const getEntryColor = (type: LogEntry['type']) => {
        switch (type) {
            case 'action': return 'text-sky-400';
            case 'event': return 'text-gray-300';
            case 'system': return 'text-yellow-400';
            case 'combat': return 'text-red-500 font-bold';
            default: return 'text-gray-400';
        }
    }

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl text-red-500 font-creepster tracking-wider mb-2 flex-shrink-0">Logbook</h2>
      <div ref={logContainerRef} className="flex-grow overflow-y-auto pr-2">
        <ul>
          {logEntries.map((entry) => (
            <li key={entry.id} className={`py-1 border-b border-gray-700/50 ${getEntryColor(entry.type)}`}>
                {entry.message}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LogPanel;
