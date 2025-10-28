
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, GameEvent, Choice, LogEntry } from './types';
import { INITIAL_GAME_STATE, ENCOUNTER_CHANCE_PER_TURN, CHARLES_ADVANCE_PER_TURN } from './constants';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import EndScreen from './components/EndScreen';
import { generateGameEvent } from './services/geminiService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [playerHealth, setPlayerHealth] = useState<number>(INITIAL_GAME_STATE.playerHealth);
  const [trainHealth, setTrainHealth] = useState<number>(INITIAL_GAME_STATE.trainHealth);
  const [ammo, setAmmo] = useState<number>(INITIAL_GAME_STATE.ammo);
  const [scrap, setScrap] = useState<number>(INITIAL_GAME_STATE.scrap);
  const [charlesDistance, setCharlesDistance] = useState<number>(INITIAL_GAME_STATE.charlesDistance);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [gameLog, setGameLog] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEncounter, setIsEncounter] = useState<boolean>(false);
  const [charlesHealth, setCharlesHealth] = useState<number>(INITIAL_GAME_STATE.charlesHealth);
  
  const addLog = useCallback((message: string, type: 'action' | 'event' | 'system' | 'combat' = 'event') => {
    setGameLog(prevLog => [{ message, type, id: Date.now() + Math.random() }, ...prevLog].slice(0, 100));
  }, []);

  const resetGame = useCallback(() => {
    setPlayerHealth(INITIAL_GAME_STATE.playerHealth);
    setTrainHealth(INITIAL_GAME_STATE.trainHealth);
    setAmmo(INITIAL_GAME_STATE.ammo);
    setScrap(INITIAL_GAME_STATE.scrap);
    setCharlesDistance(INITIAL_GAME_STATE.charlesDistance);
    setCharlesHealth(INITIAL_GAME_STATE.charlesHealth);
    setCurrentEvent(null);
    setGameLog([]);
    setIsEncounter(false);
    setIsLoading(false);
    setGameState(GameState.Start);
  }, []);

  const startGame = useCallback(() => {
    resetGame();
    setGameState(GameState.Playing);
    addLog("The rusty engine sputters to life. You're on your own now.", 'system');
  }, [addLog, resetGame]);

  const fetchNextEvent = useCallback(async () => {
    setIsLoading(true);
    try {
      const event = await generateGameEvent({ playerHealth, trainHealth, ammo, scrap, charlesDistance });
      setCurrentEvent(event);
      addLog(event.description, 'event');
    } catch (error) {
      console.error("Failed to generate game event:", error);
      addLog("An ominous silence hangs in the air... the path ahead is unclear. [Error generating event]", 'system');
      // Fallback event
      setCurrentEvent({
        description: "Your radio crackles with static, then silence. You feel a sense of unease. You must decide what to do.",
        choices: [
          { text: "Hunker down and repair the train", action: "REPAIR", cost: { scrap: 5 } },
          { text: "Push forward into the unknown", action: "MOVE_ON" }
        ]
      });
    } finally {
      setIsLoading(false);
    }
  }, [playerHealth, trainHealth, ammo, scrap, charlesDistance, addLog]);

  useEffect(() => {
    if (gameState === GameState.Playing && !currentEvent && !isLoading && !isEncounter) {
      fetchNextEvent();
    }
  }, [gameState, currentEvent, isLoading, fetchNextEvent, isEncounter]);


  const handleEndTurn = useCallback(() => {
    if (isEncounter) return;

    let newCharlesDistance = charlesDistance - CHARLES_ADVANCE_PER_TURN;
    if (Math.random() < ENCOUNTER_CHANCE_PER_TURN) {
        newCharlesDistance = 0;
    }

    if (newCharlesDistance <= 0) {
      setCharlesDistance(0);
      setIsEncounter(true);
      addLog("A blood-curdling whistle echoes! Charles is here!", 'combat');
    } else {
      setCharlesDistance(newCharlesDistance);
      setCurrentEvent(null); // This will trigger fetching the next event
    }
  }, [charlesDistance, addLog, isEncounter]);

  const handleAction = useCallback((choice: Choice) => {
    if (isLoading) return;

    addLog(`You chose to: ${choice.text}`, 'action');

    let pHealth = playerHealth;
    let tHealth = trainHealth;
    let newAmmo = ammo;
    let newScrap = scrap;

    if(choice.cost?.scrap && scrap < choice.cost.scrap) {
      addLog("Not enough scrap!", "system");
      return;
    }
    if(choice.cost?.ammo && ammo < choice.cost.ammo) {
        addLog("Not enough ammo!", "system");
        return;
    }

    newScrap -= choice.cost?.scrap || 0;
    newAmmo -= choice.cost?.ammo || 0;

    switch (choice.action) {
      case 'SCAVENGE':
        const scrapFound = Math.floor(Math.random() * 15) + 5;
        const ammoFound = Math.floor(Math.random() * 5);
        newScrap += scrapFound;
        newAmmo += ammoFound;
        addLog(`Found ${scrapFound} scrap and ${ammoFound} ammo.`, 'event');
        break;
      case 'REPAIR':
        const repairAmount = (choice.cost?.scrap || 5) * 5 + 10;
        tHealth = Math.min(100, tHealth + repairAmount);
        addLog(`You repaired the train for ${repairAmount} health.`, 'event');
        break;
      case 'HEAL':
        const healAmount = (choice.cost?.scrap || 5) * 3 + 5;
        pHealth = Math.min(100, pHealth + healAmount);
        addLog(`You patched yourself up, gaining ${healAmount} health.`, 'event');
        break;
      case 'MOVE_ON':
        addLog("You push the train forward, deeper into the haunted island.", 'event');
        break;
      case 'RISKY_MOVE':
        if (Math.random() > 0.5) {
          addLog("Your risky maneuver paid off!", "event");
          setCharlesDistance(dist => dist + 20);
        } else {
          const damage = Math.floor(Math.random() * 15) + 5;
          addLog(`The train derails slightly! It takes ${damage} damage.`, 'event');
          tHealth -= damage;
        }
        break;
    }

    setPlayerHealth(pHealth);
    setTrainHealth(tHealth);
    setAmmo(newAmmo);
    setScrap(newScrap);

    if (tHealth <= 0) {
        setGameState(GameState.GameOver);
        addLog("The train breaks down completely. You are stranded.", "system");
        return;
    }
    if(pHealth <= 0) {
        setGameState(GameState.GameOver);
        addLog("Your injuries are too severe. You succumb to the darkness.", "system");
        return;
    }

    handleEndTurn();
  }, [isLoading, playerHealth, trainHealth, ammo, scrap, addLog, handleEndTurn]);

  const handleEncounterAction = (action: 'attack' | 'repair' | 'flee') => {
    addLog(`Encounter: You chose to ${action}.`, 'action');
    let tHealth = trainHealth;
    let newAmmo = ammo;
    let newCharlesHealth = charlesHealth;

    // Player's turn
    switch (action) {
        case 'attack':
            if (newAmmo >= 5) {
                const damageDealt = Math.floor(Math.random() * 20) + 15;
                newCharlesHealth -= damageDealt;
                newAmmo -= 5;
                addLog(`You blast Charles with the turret, dealing ${damageDealt} damage!`, 'combat');
            } else {
                addLog("You're out of ammo!", 'system');
            }
            break;
        case 'repair':
            if (scrap >= 10) {
                const repairAmount = Math.floor(Math.random() * 15) + 10;
                tHealth = Math.min(100, tHealth + repairAmount);
                setScrap(s => s - 10);
                addLog(`Frantically, you repair the train for ${repairAmount} health.`, 'combat');
            } else {
                addLog("Not enough scrap for emergency repairs!", 'system');
            }
            break;
        case 'flee':
            if (Math.random() > 0.6) {
                addLog("You managed to outrun Charles... for now.", 'combat');
                setIsEncounter(false);
                setCharlesDistance(INITIAL_GAME_STATE.charlesDistance / 2);
                setCurrentEvent(null);
                return;
            } else {
                addLog("You can't escape!", 'combat');
            }
            break;
    }

    setAmmo(newAmmo);
    setTrainHealth(tHealth);
    
    if (newCharlesHealth <= 0) {
        setCharlesHealth(0);
        setGameState(GameState.Victory);
        addLog("With a final, deafening shriek, the monstrous train collapses. You've won.", 'system');
        return;
    }
    
    // Charles's turn
    const damageTaken = Math.floor(Math.random() * 25) + 10;
    tHealth -= damageTaken;
    addLog(`Charles lashes out, dealing ${damageTaken} damage to the train!`, 'combat');

    setCharlesHealth(newCharlesHealth);
    setTrainHealth(tHealth);

    if (tHealth <= 0) {
        setGameState(GameState.GameOver);
        addLog("Charles tears the train apart. There is no escape.", 'system');
    }
  }


  const renderContent = () => {
    switch (gameState) {
      case GameState.Start:
        return <StartScreen onStart={startGame} />;
      case GameState.Playing:
        return (
          <GameScreen
            playerHealth={playerHealth}
            trainHealth={trainHealth}
            ammo={ammo}
            scrap={scrap}
            charlesDistance={charlesDistance}
            charlesHealth={charlesHealth}
            currentEvent={currentEvent}
            gameLog={gameLog}
            isLoading={isLoading}
            isEncounter={isEncounter}
            onAction={handleAction}
            onEncounterAction={handleEncounterAction}
          />
        );
      case GameState.GameOver:
        return <EndScreen onRestart={startGame} victory={false} />;
      case GameState.Victory:
        return <EndScreen onRestart={startGame} victory={true} />;
      default:
        return <StartScreen onStart={startGame} />;
    }
  };

  return (
    <div className="bg-black text-gray-200 min-h-screen flex items-center justify-center p-4" style={{
        backgroundImage: 'radial-gradient(circle, #1a1a1a 1px, transparent 1px)',
        backgroundSize: '20px 20px',
    }}>
        <div className="w-full max-w-5xl h-[90vh] max-h-[800px] bg-gray-900 border-4 border-red-900 shadow-lg shadow-red-900/50 flex flex-col rounded-lg overflow-hidden">
            {renderContent()}
        </div>
    </div>
  );
};

export default App;
