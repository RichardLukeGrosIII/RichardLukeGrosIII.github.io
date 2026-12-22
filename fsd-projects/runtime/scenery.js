// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/lotus.png",
    loopWidth: 0,
    instances: [{ x: 0, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/newBuilding.png",
    loopWidth: 1400,
    instances: [
      { x: 800, width: 250, height: 400, speedX: -2 },
      { x: 500, width: 250, height: 400, speedX: -2 },
      { x: 250, width: 250, height: 400, speedX: -2 },
      { x: 1250, width: 250, height: 400, speedX: -2 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/newLamp.png",
    loopWidth: 1400,
    instances: [
      { x: 700, width: 50, height: 150, speedX: -4 },
      { x: 100, width: 50, height: 150, speedX: -4 },
      { x: 900, width: 50, height: 150, speedX: -4 },
      { x: 600, width: 50, height: 150, speedX: -4 },
    ],
  },
};
