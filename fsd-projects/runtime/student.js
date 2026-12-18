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
  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
    var currentObject = currentLevel.gameObjects[i];
    create(currentObject);
    console.log(currentObject.type, currentObject.kind);
  }
}

function create(obj) {
  if (obj.type === "obstacle") {
    makeObstacle(obj);
  } else if (obj.type === "enemy") {
    makeEnemy(obj);
  } else if (obj.type === "powerup") {
    makePowerup(obj);
  } else if (obj.type === "goal") {
    makeGoal(obj);
  } else if (obj.type === "platform") {
    makePlatform(obj);
  }
}

function filterObjects(type) {
  var matches = [];
  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
    var currentObject = currentLevel.gameObjects[i];
    if (currentObject.type === type) {
      matches.push(currentLevel.gameObjects[i]);
    }
  }
  return matches;
}

function moveGameObjects(objectList) {
  for (var i = 0; i < objectList.length; i++) {
    var currentObj = objectList[i];
    currentObj.x += currentObj.speedX - currentLevel.speed;
  }
}

function handleProjectileCollisions() {
  /*
  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
  var currentObject = currentLevel.gameObjects[i];
  for (var j = 0; j < currentLevel.gameObjects.length; j++) {
  var currentProjectile = not sure really
  if (isCollidingWithProjectile(currentProjectile, currentObject) === true) {
  handleProjectileObjectCollision(j, i);
  }
  }
  }

  */
}

function handleHallebotGenericCollisions() {
  for (var i = 0; i < gameObjects.length; i++) {
    var currentObject = gameObjects[i];
    if (currentObject[i] !== "platform") {
      if (isGenericCollision(currentObject) === true) {
        handleHallebotGenericCollisions(i);
      }
    }
  }
}

function triggerLevelTransition() {
  currentLevelIndex += 1;
  currentLevel[0] = currentLevelIndex;
  gameObjects = [];
  if (currentLevelIndex >= LEVELS.length) {
    player.winConditionMet = true;
  }
}
