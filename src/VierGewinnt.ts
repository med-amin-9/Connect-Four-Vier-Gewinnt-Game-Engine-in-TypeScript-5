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
    private spielBrett: (Leer | Spieler)[][];

    constructor(sizeX: number = 7, sizeY: number = 6) {
        if (sizeX <= 0 || sizeY <= 0) {
            throw new Error("Spielfeldgröße muss positiv sein.");
        }

        // Leeres Spielfeld initialisieren
        this.spielBrett = [];
        for (let i = 0; i < sizeX; i++) {
            this.spielBrett[i] = []; // Initialisiere die Zeile
            for (let j = 0; j < sizeY; j++) {
                this.spielBrett[i][j] = LEER; // Setze jedes Feld auf LEER
            }
        }
    }

    public get sizeX(): number {
        return this.spielBrett.length;
    }

    public get sizeY() {
        if (this.spielBrett.length > 0){
            return this.spielBrett[0].length;
        }else {
            return 0; 
        }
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