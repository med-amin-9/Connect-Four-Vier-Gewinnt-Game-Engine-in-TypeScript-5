import { VierGewinnt } from "../src/VierGewinnt";

//3.2 property Accessors
test("test sizeX and sizeY without constructor arg", () => {
    const vierGewinnt = new VierGewinnt();
    expect(vierGewinnt.sizeX).toBe(7);
    expect(vierGewinnt.sizeY).toBe(6);
});

test("test sizeX and sizeY with constructur arg", () => {
    const vierGewinnt = new VierGewinnt(4, 20);
    expect(vierGewinnt.sizeX).toBe(4);
    expect(vierGewinnt.sizeY).toBe(20);
});

test("test sizeX and sizeY with negative (error) values", () => {
    expect(() => {
        new VierGewinnt(-5, -3);
    }).toThrow("Spielfeldgröße muss positiv sein.");
});