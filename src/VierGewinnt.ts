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
        console.log("SpielBrett wurde auf leer initialisiert und enthält jetzt:\n" + this.spielBrett)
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

    public get sizeY(): number {
        if (this.spielBrett.length > 0){
            return this.spielBrett[0].length;
        }else {
            return 0; 
        }
    }

    public set(x: number, stein: Spieler): boolean {
        if (x < 0 || x >= this.sizeX) {
            throw new Error("Ungültige X-Koordinate.");
        }

        for (let y = this.sizeY - 1; y >= 0; y--) {
            if (this.spielBrett[x][y] === LEER) {
                this.spielBrett[x][y] = stein;
                return true;
            }
        }
        return false;
    }
 
    public get(x: number, y: number): Spieler | Leer {
        if (x < 0 || x >= this.sizeX || y < 0 || y >= this.sizeY) {
            throw new Error("Ungültige Koordinaten.");
        }
        return this.spielBrett[x][y];
    }

    public istVoll(): boolean {
        return this.spielBrett.every(column => column.every(field => field !== LEER));
    }    

    public gewinner(): Spieler | null {
        // Check horizontal
        for (let x = 0; x < this.sizeX; x++) {
            for (let y = 0; y < this.sizeY; y++) {
                const stein = this.spielBrett[x][y];
                if (stein !== LEER) {
                    // Check right
                    if (
                        x + 3 < this.sizeX &&
                        this.spielBrett[x + 1][y] === stein &&
                        this.spielBrett[x + 2][y] === stein &&
                        this.spielBrett[x + 3][y] === stein
                    ) {
                        return stein;
                    }
                    // Check down
                    if (
                        y + 3 < this.sizeY &&
                        this.spielBrett[x][y + 1] === stein &&
                        this.spielBrett[x][y + 2] === stein &&
                        this.spielBrett[x][y + 3] === stein
                    ) {
                        return stein;
                    }
                    // Check diagonal down-right
                    if (
                        x + 3 < this.sizeX &&
                        y + 3 < this.sizeY &&
                        this.spielBrett[x + 1][y + 1] === stein &&
                        this.spielBrett[x + 2][y + 2] === stein &&
                        this.spielBrett[x + 3][y + 3] === stein
                    ) {
                        return stein;
                    }
                    // Check diagonal down-left
                    if (
                        x - 3 >= 0 &&
                        y + 3 < this.sizeY &&
                        this.spielBrett[x - 1][y + 1] === stein &&
                        this.spielBrett[x - 2][y + 2] === stein &&
                        this.spielBrett[x - 3][y + 3] === stein
                    ) {
                        return stein;
                    }
                }
            }
        }
        return null; // No winner
    }    

    // Ergänzen Sie hier Hilfsmethoden nach Bedarf.
}