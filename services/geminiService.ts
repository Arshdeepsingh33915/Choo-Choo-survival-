
import { GoogleGenAI, Type } from "@google/genai";
import { GameEvent, GameStatus } from '../types';

// This is a placeholder for the actual API key which should be set in environment variables
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock response.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const eventSchema = {
    type: Type.OBJECT,
    properties: {
        description: {
            type: Type.STRING,
            description: "A suspenseful, dark, and descriptive paragraph setting the scene for the player. Max 150 characters.",
        },
        choices: {
            type: Type.ARRAY,
            description: "An array of 2 to 3 choices the player can make. Choices should have clear risk/reward.",
            items: {
                type: Type.OBJECT,
                properties: {
                    text: {
                        type: Type.STRING,
                        description: "The text describing the choice for the button. Max 40 characters.",
                    },
                    action: {
                        type: Type.STRING,
                        enum: ['SCAVENGE', 'REPAIR', 'MOVE_ON', 'HEAL', 'RISKY_MOVE'],
                        description: "The action type for this choice."
                    },
                    cost: {
                        type: Type.OBJECT,
                        properties: {
                            scrap: { type: Type.NUMBER, description: "The amount of scrap this action costs." }
                        },
                        nullable: true,
                    },
                },
                required: ['text', 'action'],
            },
        },
    },
    required: ['description', 'choices'],
};

const mockEvent: GameEvent = {
    description: "The tracks lead into a decaying tunnel, dripping with foul water. Strange echoes bounce off the walls. A faint metallic scraping can be heard.",
    choices: [
        { text: "Brave the tunnel", action: "MOVE_ON" },
        { text: "Scavenge the entrance", action: "SCAVENGE" },
        { text: "Repair before entering (5 scrap)", action: "REPAIR", cost: { scrap: 5 } }
    ]
};

export const generateGameEvent = async (status: GameStatus): Promise<GameEvent> => {
    if (!API_KEY) {
        return new Promise(resolve => setTimeout(() => resolve(mockEvent), 1000));
    }

    try {
        const prompt = `
        You are the storyteller for a dark survival horror game called "Choo-Choo Survival". The player is on a train, hunted by a monster spider-train named Charles. Create the next event.
        The tone must be dark, suspenseful, and gritty.
        Current game status:
        - Player Health: ${status.playerHealth}/100
        - Train Health: ${status.trainHealth}/100
        - Ammo: ${status.ammo}
        - Scrap: ${status.scrap}
        - Charles's Distance: ${status.charlesDistance} (100 is far, 0 is an attack)

        Generate a JSON object describing a new scenario with choices. The choices should be logical based on the description and have clear risk/reward. For example, scavenging is risky but can yield resources. Repairing costs scrap. Moving on is safe but yields nothing.
        
        Constraints:
        - Description must be under 150 characters.
        - Choice text must be under 40 characters.
        - Always provide 2-3 choices.
        - If the player is low on scrap, offer a choice to find some.
        - If the train is damaged, offer a choice to repair.
        - Do not make choices that cost more scrap than the player has (${status.scrap}).
        - Adhere strictly to the provided JSON schema.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: eventSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const eventData = JSON.parse(jsonText);
        
        // Basic validation
        if (!eventData.description || !eventData.choices || eventData.choices.length === 0) {
            console.error("Invalid event structure from Gemini:", eventData);
            return mockEvent;
        }

        return eventData as GameEvent;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return mockEvent; // Return mock event on API error
    }
};
