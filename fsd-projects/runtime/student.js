function moveScenery() {
  for (var i = 0; i < scenery.building.instances.length; i++) {
    var buildingInstance = scenery.building.instances[i];
    buildingInstance.x += buildingInstance.speedX - currentLevel.speed;
    if (buildingInstance.x + buildingInstance.width < 0) {
     buildingInstance.x = scenery.building.loopWidth;
    }
  }
  for (var i = 0; i < scenery.lamp.instances.length; i++) {
    var lampInstance = scenery.lamp.instances[i];
    lampInstance.x += lampInstance.speedX - currentLevel.speed;
    if (lampInstance.x + lampInstance.width < 0) {
     lampInstance.x = scenery.lamp.loopWidth;
    }
  }
}

function generateLevel() {
  for (var i = 0; i < LEVELS[currentLevel[gameObjects.length]]; i++) {
  var currentObject = currentLevel.gameObjects[i];
  create(currentObject);
  }
}

function create(obj) {
  if (obj.type === "obstacle") {
    make(obj)
  }
  else if (obj.type === "enemy") {
    make(obj)
  }
  else if (obj.type === "powerup") {
    make(obj)
  }
  else if (obj.type === "goal") {
    make(obj)
  }
  else if (obj.type === "platform") {
    make(obj)
  }
}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
