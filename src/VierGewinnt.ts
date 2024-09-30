/**
 * Hilfstyp für Spielsteine / Helper type for stones of players.
 */
export type Spieler = "X" | "O";
/**
 * Typ für leeres Feld / Type for empty field.
 */
export type Leer = " "

/**
 * Leers Feld / empty field
 */
const LEER: Leer = " ";


export class VierGewinnt {

    // Ergänzen Sie hier Felder nach Bedarf

    constructor(sizeX: number = 7, sizeY: number = 6) {
        throw new Error("Not implemented");
    }

    public get sizeX() {
        throw new Error("Not implemented");
    }
    
    public get sizeY() {
        throw new Error("Not implemented");
    }

    public set(x: number, stein: Spieler): boolean {
        throw new Error("Not implemented");
    }

    public get(x: number, y: number): Spieler | Leer {
        throw new Error("Not implemented");
    }

    public istVoll(): boolean {
        throw new Error("Not implemented");
    }

    public gewinner(): Spieler | null {
        throw new Error("Not implemented");
    }

    // Ergänzen Sie hier Hilfsmethoden nach Bedarf.


}