import { VierGewinnt } from "../src/VierGewinnt";

//3.2 property Accessors
test("test constructor without arg", () => {
    const vierGewinnt = new VierGewinnt();
    expect(vierGewinnt.sizeX).toBe(7);
    expect(vierGewinnt.sizeY).toBe(6);
});

test("test constructur with arg", () => {
    const vierGewinnt = new VierGewinnt(4, 20);
    expect(vierGewinnt.sizeX).toBe(4);
    expect(vierGewinnt.sizeY).toBe(20);
});

test("test constructur with negative (error) values", () => {
    expect(() => {
        new VierGewinnt(-5, -3);
    }).toThrow("Spielfeldgröße muss positiv sein.");
});

//3.3 Felder Setzen und Abfragen: 
test("set should correctly place a stone in an empty column", () => {
    const spiel = new VierGewinnt();
    expect(spiel.set(0, "X")).toBe(true);
    expect(spiel.get(0, 5)).toBe("X");
  });
  
  test("set should stack stones in a column", () => {
    const spiel = new VierGewinnt();
    spiel.set(0, "X");
    expect(spiel.set(0, "O")).toBe(true);
    expect(spiel.get(0, 4)).toBe("O");
    expect(spiel.get(0, 5)).toBe("X");
  });
  
  test("set should return false when the column is full", () => {
    const spiel = new VierGewinnt(1, 2);
    expect(spiel.set(0, "X")).toBe(true);
    expect(spiel.set(0, "O")).toBe(true);
    expect(spiel.set(0, "X")).toBe(false);
  });
  
  test("get should throw an error for invalid coordinates", () => {
    const spiel = new VierGewinnt();
    expect(() => spiel.get(-1, 0)).toThrow("Ungültige Koordinaten.");
    expect(() => spiel.get(0, -1)).toThrow("Ungültige Koordinaten.");
    expect(() => spiel.get(7, 0)).toThrow("Ungültige Koordinaten.");
    expect(() => spiel.get(0, 6)).toThrow("Ungültige Koordinaten.");
  });  

  //3.4 gewinner ermittlen:
  test("Horizontal winner", () => {
    const spiel = new VierGewinnt(7, 6);
    spiel.set(0, "X");
    spiel.set(1, "X");
    spiel.set(2, "X");
    spiel.set(3, "X");
    expect(spiel.gewinner()).toBe("X");
  });
  
  test("Vertical winner", () => {
    const spiel = new VierGewinnt(7, 6);
    spiel.set(0, "X");
    spiel.set(0, "X");
    spiel.set(0, "X");
    spiel.set(0, "X");
    expect(spiel.gewinner()).toBe("X");
  });
  
  test("Diagonal winner (top-left to bottom-right)", () => {
    const spiel = new VierGewinnt(7, 6);
    spiel.set(0, "X");
    spiel.set(1, "O");
    spiel.set(1, "X");
    spiel.set(2, "O");
    spiel.set(2, "O");
    spiel.set(2, "X");
    spiel.set(3, "O");
    spiel.set(3, "O");
    spiel.set(3, "O");
    spiel.set(3, "X");
    expect(spiel.gewinner()).toBe("X");
  });
  
  test("No winner", () => {
    const spiel = new VierGewinnt(7, 6);
    spiel.set(0, "X");
    spiel.set(1, "O");
    expect(spiel.gewinner()).toBe(null);
  });  

  //3.5 is Voll ohne schleife
  
  test("istVoll should return false for an empty board", () => {
    const spiel = new VierGewinnt();
    expect(spiel.istVoll()).toBe(false);
  });
  
  test("istVoll should return false for a partially filled board", () => {
    const spiel = new VierGewinnt();
    spiel.set(0, "X");
    spiel.set(1, "O");
    expect(spiel.istVoll()).toBe(false);
  });
  
  test("istVoll should return true for a completely filled board", () => {
    const spiel = new VierGewinnt(2, 2); // Small board for testing
    spiel.set(0, "X");
    spiel.set(0, "O");
    spiel.set(1, "X");
    spiel.set(1, "O");
    expect(spiel.istVoll()).toBe(true);
  });