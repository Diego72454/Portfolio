import { Pet } from "./pet.js";

const sheet = new URL("./pet-sheet.png", import.meta.url).href;

window.pet = new Pet({
  size: 140,
  sleepAfter: 12000,
  happyOn: "a[href], button",
  sheet: {
    src: sheet, frames: 9, ratio: 0.836, fps: 6,
    anim: { walk: [0,1,2,3,4,5,6,7], happy: [0,1,2,3,4,5,6,7], idle: [3], sleep: [3], air: [0], drag: [0], bump: [8], dazed: [8] }
  }
});