
export enum GameState {
    Start = 'START',
    Playing = 'PLAYING',
    GameOver = 'GAME_OVER',
    Victory = 'VICTORY',
}

export interface Choice {
    text: string;
    action: 'SCAVENGE' | 'REPAIR' | 'MOVE_ON' | 'HEAL' | 'RISKY_MOVE' | 'SET_TRAP';
    cost?: {
        scrap?: number;
        ammo?: number;
    };
}

export interface GameEvent {
    description: string;
    choices: Choice[];
}

export interface GameStatus {
    playerHealth: number;
    trainHealth: number;
    ammo: number;
    scrap: number;
    charlesDistance: number;
}

export interface LogEntry {
    id: number;
    message: string;
    type: 'action' | 'event' | 'system' | 'combat';
}
