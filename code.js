// SOUND EFFECTS:
// CLICK: playSound("assets/category_retro/retro_game_click.mp3", false);
// CORRECT CLICK/SCORE: playSound("assets/category_points/vibrant_game_ding_touch_1.mp3", false);
// EXPLOSION: playSound("assets/category_explosion/8bit_explosion.mp3", false);
// BALL HIT: playSound("assets/category_hits/retro_game_hit_block_3.mp3", false);
// PONG WALL HIT: playSound("assets/category_hits/retro_game_weapon_-_gauntlet_punch_3.mp3", false);

// SUBTLE BACKTRACK (ART/CROSSWORD): playSound("assets/category_loops/pulsating_discovery_loop1.mp3", false);
// RETRO BACKTRACK (CHASER) : playSound("assets/category_loops/show_me_a_hero_middle_loop.mp3", false);
// SPOOKY BACKTRACK: playSound("assets/category_loops/misguided_rabbit_chase_minimal_loop.mp3", false);
// RETRO BACKTRACK (PONG): playSound("assets/category_background/synthesize.mp3", false);
// RETRO BACKTRACK (PONGMENU): playSound("assets/category_background/eerie_beginnings.mp3", false);
// RETRO BACKTRACK (MOLE/CROSSWORD): playSound("assets/category_background/fantasy.mp3", false);
// CALM BACKTRACK (MOLEMENU): playSound("assets/category_background/gametime.mp3", false);
// JAZZY BACKTRACK: playSound("assets/category_background/jazzy_beats.mp3", false);
// RETRO BACKTRACK (CLCIKERMENU) : playSound("assets/category_background/outback.mp3", false);
// RETRO BACKTRACK (CHASERMENU) : playSound("assets/category_background/progression.mp3", false);
// RETRO BACKTRACK (CHASER): playSound("assets/category_background/repitition.mp3", false);
// RETRO BACKTRACK (ART) : playSound("assets/category_background/stride.mp3", false);
// CALM BACKTRACK (MENU): playSound("assets/category_background/wavering_wind.mp3", false);

// MAIN MENU:
var currentGame = "MainMenu";
setScreen("MainMenu");
playSound("assets/category_background/wavering_wind.mp3", true);
// Next Page:
onEvent("NextPageBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  setScreen("MainMenuPG2");
  currentGame  = "MainMenu";
});
// Previous Page:
onEvent("PreviousPageBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  setScreen("MainMenu");
  currentGame  = "MainMenu";
});
// Pong:
onEvent("PlayPongButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_background/eerie_beginnings.mp3", true);
  setScreen("PongGameMENU");
  currentGame  = "pongMENU";
});
// Whack a Mole:
onEvent("PlayWhackButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_background/gametime.mp3", true);
  setScreen("WhackAMoleMENU");
  currentGame  = "moleMENU";
});
// Card Clicker:
onEvent("PlayCardClickerBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_background/outback.mp3", true);
  setScreen("ClickerMENU");
  currentGame  = "clickerMENU";
});
// Chaser:
onEvent("PlayChaserGameBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_background/progression.mp3", true);
  setScreen("ChaserMENU");
  currentGame  = "chaserMENU";
});
// Pixel:
onEvent("PlayPixelMenuBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_loops/pulsating_discovery_loop1.mp3", true);
  setScreen("ArtMENU");
  currentGame  = "artMENU";
});
// Crossword:
onEvent("PlayCrosswordMenuBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_background/fantasy.mp3", true);
  setScreen("CrosswordMENU");
  currentGame  = "crosswordMENU";
});
// Forger:
onEvent("PlayForgerBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/wavering_wind.mp3");
  playSound("assets/category_nature/forest_woodland_ambience.mp3", true);
  setScreen("ForgerMENU");
  currentGame  = "forgerMENU";
});










// PONG GAME CODE - LVL 1:
// VARIABLES:
// Ball:
var ballX = 160;
var ballY = 200;
var ballSpeedX = 2;
var ballSpeedY = 1.5;
var ballSize = 20;
// Paddle:
var paddleX = 290;
var paddleY = 160;
var paddleWidth = 30;
var paddleHeight = 80;
// Game:
var scorePong = 0;
var BestScorePONG = 0;
var PongGameRunning = true;

// MENU:
onEvent("PlayPongMenuButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "pongMENU";
  setScreen("PongLevelSELECT");
});
onEvent("PlayPongLVL1Button", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/eerie_beginnings.mp3");
  playSound("assets/category_background/synthesize.mp3", true);
  currentGame = "pong";
  setScreen("PongGame");
  resetPong();
  startPong();
});
onEvent("PlayPongLVL2Button", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/eerie_beginnings.mp3");
  playSound("assets/category_background/synthesize.mp3", true);
  currentGame = "pongLVL2";
  setScreen("PongGameLVL2");
  resetPongLVL2();
  startPongLVL2();
});
onEvent("PongMenuButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/eerie_beginnings.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  setScreen("MainMenu");
});
onEvent("PongHowToButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "pongHowTo";
  setScreen("PongGameHOWTO");
});
onEvent("PongHowToBackButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "pongMENU";
  setScreen("PongGameMENU");
});

// BUTTONS:
// Up:
onEvent("UpButton", "click", function () {
playSound("assets/category_retro/retro_game_click.mp3");
paddleY = paddleY - 20;
if (paddleY < 0) {
paddleY = 0;
}
setPosition("Paddle", paddleX, paddleY);
});
// Down:
onEvent("DownButton", "click", function () {
playSound("assets/category_retro/retro_game_click.mp3");
paddleY = paddleY + 20;
if (paddleY > 320) {
paddleY = 320;
}
setPosition("Paddle", paddleX, paddleY);
});

// TIMER:
var PongGameRunning = false;
var TimeLoop = 60;
var PongTimerLoop = 60;
function pongTimer() {
  stopTimedLoop(PongTimerLoop);
  PongTimerLoop = timedLoop(1000, function() {
  if (currentGame !== "pong" || !PongGameRunning) {
  return;
  }
  TimeLoop = TimeLoop - 1;
  setText("Lvl1TimerPongLabel", TimeLoop);
  if (TimeLoop <= 0) {
      PongGameRunning = false;
      setScreen("PongGameRESTART");
      setText("PongScoreGameOverLabel", scorePong);
    }
  });
}

onEvent("PlayPongLVL1Button" || "PongRestartButton", "click", function() {
  TimeLoop = 60;
  PongGameRunning = true;
  setScreen("PongGame");
  resetPong();
  startPong();
});
onEvent("MenuPongButton", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/synthesize.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  PongGameRunning = false;
  stopPong();
  setScreen("MainMenu");
  currentGame = "menu";
});
onEvent("PongRestartButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  TimeLoop = 60;
  resetPong();
});
onEvent("MenuPongButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/synthesize.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  setScreen("MainMenu");
  stopPong();
  currentGame = "menu";
});

// GAME CODE:
// Loop:
var pongLoop;
function startPong() {
  PongGameRunning = true;
  stopTimedLoop(pongLoop);
  pongTimer();
  pongLoop = timedLoop(20, function() {
    if (currentGame !== "pong" || !PongGameRunning) {
    return;
    }
    // Move ball:
    ballX = ballX + ballSpeedX;
    ballY = ballY + ballSpeedY;
    setPosition("Ball", ballX, ballY);
    // Top wall:
    if (ballY <= 0) {
    ballSpeedY = ballSpeedY * -1;
    playSound("assets/category_hits/retro_game_hit_block_3.mp3");
    }
    // Bottom wall:
    if (ballY >= 350) {
    ballSpeedY = ballSpeedY * -1;
    playSound("assets/category_hits/retro_game_hit_block_3.mp3");
    }
    // Left wall:
    if (ballX <= 0) {
    ballSpeedX = ballSpeedX * -1;
    playSound("assets/category_hits/retro_game_hit_block_3.mp3");
    }
    if (ballX + ballSize >= paddleX && (ballX <= (paddleX + paddleWidth) && (ballY + ballSize >= paddleY && ballY <= (paddleY + paddleHeight)))) {
      ballX = paddleX - ballSize - 1;
      ballSpeedX = ballSpeedX * -1;
      playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
      scorePong = scorePong + 1;
      setText("PongScoreLabel", scorePong);
    }
    // BEST SCORE:
    if (scorePong > BestScorePONG) {
      BestScorePONG = scorePong;
      setText("PongBestScoreLabel", BestScorePONG);
    }
    // Game Over:
    if (ballX > 310) {
    PongGameRunning = false;
    setScreen("PongGameRESTART");
    setText("PongScoreGameOverLabel", scorePong);
    }
  });
}

//  STOP GAME:
function stopPong() {
  PongGameRunning = false;
  stopTimedLoop(pongLoop);
  stopTimedLoop(PongTimerLoop);
}

//  RESTART GAME:
function resetPong() {
  setScreen("PongGame");
  //Reset Ball
  ballX = 20;
  ballY = 20;
  ballSpeedX = 2;
  ballSpeedY = 1.5;
  //Reset Paddle 
  paddleY = 160;
  setPosition("Paddle", paddleX, paddleY);
  //Reset Score
  scorePong = 0;
  setText("PongScoreLabel", + scorePong);
  //Restart Game 
  PongGameRunning = true;
}


// PONG GAME CODE - LVL 2:
// VARIABLES:
// Ball:
var ballXLVL2 = 160;
var ballYLVL2 = 200;
var ballSpeedXLVL2 = 2;
var ballSpeedYLVL2 = 1.8;
var ballSizeLVL2 = 20;
// Paddle:
var paddleXLVL2 = 290;
var paddleYLVL2 = 160;
var paddleWidthLVL2 = 30;
var paddleHeightLVL2 = 80;
// Game:
var scorePongLVL2 = 0;
var BestScorePONGLVL2 = 0;
var PongGameRunningLVL2 = true;
//Wall Mover:
var PongWallX = 65;
var PongWallY = 240;
var WallWidth = 21;
var WallHeight = 75;

// BUTTONS:
// Up:
onEvent("UpButtonLVL2", "click", function () {
playSound("assets/category_retro/retro_game_click.mp3");
paddleYLVL2 = paddleYLVL2 - 20;
if (paddleYLVL2 < 0) {
paddleYLVL2 = 0;
}
setPosition("PaddleLVL2", paddleXLVL2, paddleYLVL2);
});
// Down:
onEvent("DownButtonLVL2", "click", function () {
playSound("assets/category_retro/retro_game_click.mp3");
paddleYLVL2 = paddleYLVL2 + 20;
if (paddleYLVL2 > 320) {
paddleYLVL2 = 320;
}
setPosition("PaddleLVL2", paddleXLVL2, paddleYLVL2);
});

// TIMER:
var PongGameRunningLVL2 = false;
var TimeLoopLVL2 = 90;
var PongTimerLoopLVL2 = 90;
function pongTimerLVL2() {
  stopTimedLoop(PongTimerLoopLVL2);
  PongTimerLoopLVL2 = timedLoop(1000, function() {
  if (!PongGameRunningLVL2) {
      return;
    }
  TimeLoopLVL2 = TimeLoopLVL2 - 1;
  setText("Lvl2TimerPongLabel", TimeLoopLVL2);
  if (TimeLoopLVL2 <= 0) {
      PongGameRunningLVL2 = false;
      setScreen("PongGameRESTARTLVL2");
      setText("PongScoreGameOverLabelLVL2", scorePongLVL2);
    }
  });
}

onEvent("PlayPongLVL2Button" || "PongRestartButtonLVL2", "click", function() {
  TimeLoopLVL2 = 90;
  PongGameRunningLVL2 = true;
  setScreen("PongGameLVL2");
  resetPongLVL2();
  startPongLVL2();
});
onEvent("MenuPongButtonLVL2", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/synthesize.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  PongGameRunningLVL2 = false;
  setScreen("MainMenu");
  currentGame = "menu";
});
onEvent("PongRestartButtonLVL2", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  TimeLoopLVL2 = 90;
  resetPongLVL2();
});
onEvent("MenuPongButtonLVL2", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/synthesize.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  setScreen("MainMenu");
  stopPongLVL2();
  currentGame = "menu";
});

// GAME CODE:
// Loop:
var pongLoopLVL2;
function startPongLVL2() {
  PongGameRunningLVL2 = true;
  stopTimedLoop(pongLoopLVL2);
  pongTimerLVL2();
  pongLoopLVL2 = timedLoop(15, function() {
    if (currentGame !== "pongLVL2" || !PongGameRunningLVL2) {
    return;
    }
    // Move ball:
    ballXLVL2 = ballXLVL2 + ballSpeedXLVL2;
    ballYLVL2 = ballYLVL2 + ballSpeedYLVL2;
    setPosition("BallLVL2", ballXLVL2, ballYLVL2);
    // Top wall:
    if (ballYLVL2 <= 0) {
    ballSpeedYLVL2 = ballSpeedYLVL2 * -1;
    playSound("assets/category_hits/retro_game_hit_block_3.mp3");
    }
    // Bottom wall:
    if (ballYLVL2 >= 350) {
    ballSpeedYLVL2 = ballSpeedYLVL2 * -1;
    playSound("assets/category_hits/retro_game_hit_block_3.mp3");
    }
    // Left wall:
    if (ballXLVL2 <= 0) {
    ballSpeedXLVL2 = ballSpeedXLVL2 * -1;
    playSound("assets/category_hits/retro_game_hit_block_3.mp3");
    }
    //Wall Hit:
    if (ballXLVL2 + ballSizeLVL2 >= PongWallX && (ballXLVL2 <= (PongWallX + WallWidth) && (ballYLVL2 + ballSizeLVL2 >= PongWallY && ballYLVL2 <= PongWallY + WallHeight))) {
      playSound("assets/category_hits/retro_game_weapon_-_gauntlet_punch_3.mp3");
      ballSpeedXLVL2 = ballSpeedXLVL2 * -1;
      setPosition("BrickWall", randomNumber(0, 250), randomNumber(0, 300), 30, 75);
      PongWallX = getXPosition("BrickWall");
      PongWallY = getYPosition("BrickWall");
    }
    if (ballXLVL2 + ballSizeLVL2 >= paddleXLVL2 && (ballXLVL2 <= (paddleXLVL2 + paddleWidthLVL2) && (ballYLVL2 + ballSizeLVL2 >= paddleYLVL2 && ballYLVL2 <= paddleYLVL2 + paddleHeightLVL2))) {
      ballXLVL2 = (paddleXLVL2 - ballSizeLVL2) - 1;
      ballSpeedXLVL2 = ballSpeedXLVL2 * -1;
      playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
      scorePongLVL2 = scorePongLVL2 + 1;
      setText("PongScoreLabelLVL2", scorePongLVL2);
    }
    // BEST SCORE:
    if (scorePongLVL2 > BestScorePONGLVL2) {
      BestScorePONGLVL2 = scorePongLVL2;
      setText("PongBestScoreLabelLVL2", BestScorePONGLVL2);
    }
    // Game Over:
    if (ballXLVL2 > 310) {
    PongGameRunningLVL2 = false;
    setScreen("PongGameRESTARTLVL2");
    setText("PongScoreGameOverLabelLVL2", scorePongLVL2);
    }
  });
}

//  STOP GAME:
function stopPongLVL2() {
  PongGameRunning = false;
  stopTimedLoop(pongLoopLVL2);
  stopTimedLoop(PongTimerLoopLVL2);
}

//  RESTART GAME:
function resetPongLVL2() {
  setScreen("PongGameLVL2");
  //Reset Ball
  ballXLVL2 = 20;
  ballYLVL2 = 20;
  ballSpeedXLVL2 = 2;
  ballSpeedYLVL2 = 1.8;
  //Reset Paddle 
  paddleYLVL2 = 160;
  setPosition("PaddleLVL2", paddleXLVL2, paddleYLVL2);
  //Reset Wall 
  PongWallX = 65;
  PongWallY = 240;
  setPosition("BrickWall", PongWallX, PongWallY);
  //Reset Score
  scorePongLVL2 = 0;
  setText("PongScoreLabelLVL2", + scorePongLVL2);
  //Restart Game 
  PongGameRunningLVL2 = true;
}










// WHACK A MOLE GAME CODE:
// VARIABLES
// Items:
var mole = "assets/Mole.png";
var bomb = "assets/Bomb.png";
// Game:
var scoreMole = 0;
var BestScoreMOLE = 0;
var MoleGameRunning = true;

// MENU:
onEvent("PlayMoleMenuButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/gametime.mp3");
  playSound("assets/category_background/fantasy.mp3", true);
  currentGame = "mole";
  setScreen("WhackAMole");
  UpdateBoardMole();
  startMole();
});
onEvent("MoleMenuButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/gametime.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  stopMole();
  setScreen("MainMenu");
});
onEvent("MoleHowToButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "moleHowTo";
  setScreen("WhackAMoleHOWTO");
});
onEvent("BackMoleButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "moleMENU";
  setScreen("WhackAMoleMENU");
});

// TIMER:
var MoleGameRunning = false;
var TimeLoopMole = 60;
var MoleTimerLoop = 90;
function MoleTimer() {
  stopTimedLoop(MoleTimerLoop);
  MoleTimerLoop = timedLoop(1000, function() {
  if (!MoleGameRunning) {
      return;
    }
  TimeLoopMole = TimeLoopMole - 1;
  setText("TimeLeftMoleLabel", TimeLoopMole);
  if (TimeLoopMole <= 0) {
      MoleGameRunning = false;
      setScreen("WhackAMoleRESTART");
      setText("ScoreMoleRestartLabel", scoreMole);
    }
  });
}

//Play Game: 
onEvent("PlayMoleMenuButton" || "RestartMoleBUTTON", "click", function() {
  TimeLoopMole = 60;
  MoleGameRunning = true;
  startMole();
  setScreen("WhackAMole");
});
// Menu Button:
onEvent("MenuMoleRestartBUTTON", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/fantasy.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  MoleGameRunning = false;
  stopMole();
  setScreen("MainMenu");
  currentGame = "menu";
});

// GAME CODE:
// Loop:
var MoleLoop;
function startMole() {
  MoleGameRunning = true;
  stopTimedLoop(MoleTimerLoop);
  MoleTimer();
  MoleLoop = timedLoop(1000, function() {
    if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  UpdateBoardMole();
  function UpdateBoardMole() {
    setText("ScoreMoleLabel", scoreMole);
    MoleGameRunning = true;
    var randomImageBomb = "Mole" + randomNumber(1, 9);
    var randomImageMole = "Mole" + randomNumber(1, 9);
    setProperty(randomImageBomb, "image", bomb);
    setProperty(randomImageMole, "image", mole);
    if ("image" == bomb) {
      setProperty(randomImageMole, "image", mole);
    } else if (("image" == mole)) {
      setProperty(randomImageBomb, "image", bomb);
    }
  }
  // BEST SCORE:
  if (scoreMole > BestScoreMOLE) {
    BestScoreMOLE = scoreMole;
    setText("BestScoreMoleLabel", BestScoreMOLE);
  }
});
}

// RESTART:
onEvent("RestartMoleBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  TimeLoopMole = 60;
  MoleGameRunning = true;
  currentGame = "mole";
  scoreMole = 0;
  UpdateBoardMole();
  setScreen("WhackAMole");
});

function stopMole() {
  PongGameRunning = false;
  stopTimedLoop(MoleLoop);
  stopTimedLoop(MoleTimerLoop);
}

// Update Board Positions:
function UpdateBoardMole() {
  var randomImageBomb = "Mole" + randomNumber(1, 9);
  var randomImageMole = "Mole" + randomNumber(1, 9);
  setProperty(randomImageBomb, "image", bomb);
  setProperty(randomImageMole, "image", mole);
  if ("image" == bomb) {
    setProperty(randomImageMole, "image", mole);
  } else if (("image" == mole)) {
    setProperty(randomImageBomb, "image", bomb);
  }
}

// BUTTONS:
onEvent("Mole1", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole1") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole1", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole1") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole2", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole2") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole2", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole2") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole3", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole3") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole3", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole3") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole4", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole4") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole4", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole4") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole5", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole5") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole5", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole5") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole6", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole6") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole6", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole6") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole7", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole7") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole7", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole7") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole8", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole8") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole8", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole8") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});
onEvent("Mole9", "click", function() {
  if (currentGame !== "mole" || !MoleGameRunning) {
  return ;
  }
  if (getImageURL("Mole9") == "assets/Mole.png") {
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreMole = scoreMole + 1;
    setText("ScoreMoleLabel", scoreMole);
    setImageURL("Mole9", "assets/Bomb.png");
    UpdateBoardMole();
  } else if ((getImageURL("Mole9") == "assets/Bomb.png")) {
    playSound("assets/category_explosion/8bit_explosion.mp3");
    MoleGameRunning = false;
    currentGame = "moleRESTART";
    setScreen("WhackAMoleRESTART");
    setText("ScoreMoleRestartLabel", scoreMole);
    UpdateBoardMole();
  }
});










// CARD CLICKER GAME CODE:
// VARIABLES
// Game:
var Lives = 3;
var scoreClicker = 0;
var BestScoreCLICKER = 0;
var ClickerGameRunning = true;

// MENU:
onEvent("PlayClickerGameButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/outback.mp3");
  playSound("assets/category_background/repitition.mp3", true);
  currentGame = "clicker";
  startClicker();
  setScreen("ClickerGame");
});
onEvent("ClickerMenuButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/outback.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  stopClicker();
  setScreen("MainMenu");
});
onEvent("ClickerHowToButton", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "clickerHowTo";
  setScreen("ClickerHOWTO");
});
onEvent("BackHowToClickerBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "clickerMENU";
  setScreen("ClickerMENU");
});

// TIMER:
var ClickerGameRunning = false;
var TimeLoopClicker = 60;
var ClickerTimerLoop = 60;
function ClickerTimer() {
  stopTimedLoop(ClickerTimerLoop);
  ClickerTimerLoop = timedLoop(1000, function() {
  if (!ClickerGameRunning) {
      return;
    }
  TimeLoopClicker = TimeLoopClicker - 1;
  setText("TimeClickerLabel", TimeLoopClicker);
  if (TimeLoopClicker <= 0) {
      ClickerGameRunning = false;
      setScreen("ClickerRESTART");
      setText("ScoreClickerLabelRestart", scoreClicker);
    }
  });
}

//Play Game: 
onEvent("PlayClickerGameButton" || "RestartClickerGameBUTTON", "click", function() {
  TimeLoopClicker = 60;
  ClickerGameRunning = true;
  startClicker();
  setScreen("ClickerGame");
});
// Menu Button:
onEvent("MenuClickerRestartBUTTON", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/repitition.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  ClickerGameRunning = false;
  stopClicker();
  setScreen("MainMenu");
  currentGame = "menu";
  TimeLoopClicker = 60;
  ClickerGameRunning = true;
  currentGame = "menu";
  scoreClicker = 0;
  Lives = 3;
  setTimeout(function() {
    Card1Click = true;
    Card2Click = true;
    Card3Click = true;
    Card4Click = true;
    Card5Click = true;
    Card6Click = true;
    FlipCard1();
    FlipCard2();
    FlipCard3();
    FlipCard4();
    FlipCard5();
    FlipCard6();
  }, 1000);
});

//GAME CODE: 
// Loop:
var ClickerLoop;
function startClicker() {
  ClickerGameRunning = true;
  stopTimedLoop(ClickerLoop);
  ClickerTimer();
  ClickerLoop = timedLoop(1000, function() {
    if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  setText("LivesClickerLabel", Lives);
  setText("ScoreClickerLabel", scoreClicker);
  ClickerGameRunning = true;
  if (Lives <= 0) {
    ClickerGameRunning = false;
    setScreen("ClickerRESTART");
    setText("ScoreClickerLabelRestart", scoreClicker);
    setProperty("Clicker1", "hidden", true);
    setTimeout(function() {
      Card1Click = true;
      Card2Click = true;
      Card3Click = true;
      Card4Click = true;
      Card5Click = true;
      Card6Click = true;
      FlipCard1();
      FlipCard2();
      FlipCard3();
      FlipCard4();
      FlipCard5();
      FlipCard6();
    }, 1000);
  }
  // BEST SCORE:
  if (scoreClicker > BestScoreCLICKER) {
    BestScoreCLICKER = scoreClicker;
    setText("BestScoreClickerLabel", BestScoreCLICKER);
  }
});
}

// RESTART:
onEvent("RestartClickerGameBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  TimeLoopClicker = 60;
  ClickerGameRunning = true;
  currentGame = "clicker";
  scoreClicker = 0;
  Lives = 3;
  setScreen("ClickerGame");
});

var Star = "assets/Star.png";
var Bomb = "assets/Bomb.png";
var Skull = "assets/Skull.png";
var Layout = 1;

function RandomCardLayout() {
  setText("LivesClickerLabel", Lives);
  Layout = randomNumber(1, 3);
  if (Layout == 1) {
    setImageURL("Clicker1", Bomb);
    setImageURL("Clicker2", Bomb);
    setImageURL("Clicker3", Star);
    setImageURL("Clicker4", Skull);
    setImageURL("Clicker5", Skull);
    setImageURL("Clicker6", Star);
  }
  if (Layout == 2) {
    setImageURL("Clicker1", Star);
    setImageURL("Clicker2", Bomb);
    setImageURL("Clicker3", Skull);
    setImageURL("Clicker4", Skull);
    setImageURL("Clicker5", Star);
    setImageURL("Clicker6", Bomb);
  }
  if (Layout == 3) {
    setImageURL("Clicker1", Skull);
    setImageURL("Clicker2", Star);
    setImageURL("Clicker3", Bomb);
    setImageURL("Clicker4", Star);
    setImageURL("Clicker5", Bomb);
    setImageURL("Clicker6", Skull);
  }
}

var Card1Click = false;
onEvent("CardImage1"  , "click", function( ) {
  RandomCardLayout();
  FlipCard1();
  if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  if (getImageURL("Clicker1") == Star) {
    scoreClicker = scoreClicker + 1;
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    setText("ScoreClickerLabel", scoreClicker);
  } else if ((getImageURL("Clicker1") == Bomb)) {
    Lives = Lives - 1;
    playSound("assets/category_explosion/8bit_explosion.mp3");
    setText("LivesClickerLabel", Lives);
  } else {
    Lives = Lives - 1;
    playSound("assets/category_digital/failure.mp3");
    setText("LivesClickerLabel", Lives);
  }
  setTimeout(function() {
    FlipCard1();
  }, 1000);
});
onEvent("Clicker1"  , "click", function( ) {
  RandomCardLayout();
  FlipCard1();
});

function FlipCard1() {
  if (Card1Click == false) {
    setProperty("CardImage1", "hidden", true);
    setProperty("CardImage1FlipLeft", "hidden", false);
    setTimeout(function() {
      setProperty("CardImage1FlipLeft", "hidden", true);
      setProperty("CardImage1FlipSide", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage1FlipSide", "hidden", true);
      setProperty("CardImage1", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("Clicker1", "hidden", false);
    }, 250);
    Card1Click = true;
  } else {
    setProperty("Clicker1", "hidden", true);
    setTimeout(function() {
      setProperty("CardImage1", "hidden", true);
      setProperty("CardImage1FlipRight", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage1FlipRight", "hidden", true);
      setProperty("CardImage1FlipSide", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("CardImage1FlipSide", "hidden", true);
      setProperty("CardImage1", "hidden", false);
    }, 300);
    Card1Click = false;
  }
}

var Card2Click = false;
onEvent("CardImage2"  , "click", function( ) {
  RandomCardLayout();
  FlipCard2();
  if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  if (getImageURL("Clicker2") == Star) {
    scoreClicker = scoreClicker + 1;
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    setText("ScoreClickerLabel", scoreClicker);
  } else if ((getImageURL("Clicker2") == Bomb)) {
    Lives = Lives - 1;
    playSound("assets/category_explosion/8bit_explosion.mp3");
    setText("LivesClickerLabel", Lives);
  } else {
    Lives = Lives - 1;
    playSound("assets/category_digital/failure.mp3");
    setText("LivesClickerLabel", Lives);
  }
  setTimeout(function() {
    FlipCard2();
  }, 1000);
});
onEvent("Clicker2"  , "click", function( ) {
  RandomCardLayout();
  FlipCard2();
});

function FlipCard2() {
  if (Card2Click == false) {
    setProperty("CardImage2", "hidden", true);
    setProperty("CardImage2FlipLeft", "hidden", false);
    setTimeout(function() {
      setProperty("CardImage2FlipLeft", "hidden", true);
      setProperty("CardImage2FlipSide", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage2FlipSide", "hidden", true);
      setProperty("CardImage2", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("Clicker2", "hidden", false);
    }, 250);
    Card2Click = true;
  } else {
    setProperty("Clicker2", "hidden", true);
    setTimeout(function() {
      setProperty("CardImage2", "hidden", true);
      setProperty("CardImage2FlipRight", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage2FlipRight", "hidden", true);
      setProperty("CardImage2FlipSide", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("CardImage2FlipSide", "hidden", true);
      setProperty("CardImage2", "hidden", false);
    }, 300);
    Card2Click = false;
  }
}

var Card3Click = false;
onEvent("CardImage3"  , "click", function( ) {
  RandomCardLayout();
  FlipCard3();
  if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  if (getImageURL("Clicker3") == Star) {
    scoreClicker = scoreClicker + 1;
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    setText("ScoreClickerLabel", scoreClicker);
  } else if ((getImageURL("Clicker3") == Bomb)) {
    Lives = Lives - 1;
    playSound("assets/category_explosion/8bit_explosion.mp3");
    setText("LivesClickerLabel", Lives);
  } else {
    Lives = Lives - 1;
    playSound("assets/category_digital/failure.mp3");
    setText("LivesClickerLabel", Lives);
  }
  setTimeout(function() {
    FlipCard3();
  }, 1000);
});
onEvent("Clicker3"  , "click", function( ) {
  RandomCardLayout();
  FlipCard3();
});

function FlipCard3() {
  if (Card3Click == false) {
    setProperty("CardImage3", "hidden", true);
    setProperty("CardImage3FlipLeft", "hidden", false);
    setTimeout(function() {
      setProperty("CardImage3FlipLeft", "hidden", true);
      setProperty("CardImage3FlipSide", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage3FlipSide", "hidden", true);
      setProperty("CardImage3", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("Clicker3", "hidden", false);
    }, 250);
    Card3Click = true;
  } else {
    setProperty("Clicker3", "hidden", true);
    setTimeout(function() {
      setProperty("CardImage3", "hidden", true);
      setProperty("CardImage3FlipRight", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage3FlipRight", "hidden", true);
      setProperty("CardImage3FlipSide", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("CardImage3FlipSide", "hidden", true);
      setProperty("CardImage3", "hidden", false);
    }, 300);
    Card3Click = false;
  }
}

var Card4Click = false;
onEvent("CardImage4"  , "click", function( ) {
  RandomCardLayout();
  FlipCard4();
  if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  if (getImageURL("Clicker4") == Star) {
    scoreClicker = scoreClicker + 1;
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    setText("ScoreClickerLabel", scoreClicker);
  } else if ((getImageURL("Clicker4") == Bomb)) {
    Lives = Lives - 1;
    playSound("assets/category_explosion/8bit_explosion.mp3");
    setText("LivesClickerLabel", Lives);
  } else {
    Lives = Lives - 1;
    playSound("assets/category_digital/failure.mp3");
    setText("LivesClickerLabel", Lives);
  }
  setTimeout(function() {
    FlipCard4();
  }, 1000);
});
onEvent("Clicker4"  , "click", function( ) {
  RandomCardLayout();
  FlipCard4();
});

function FlipCard4() {
  if (Card4Click == false) {
    setProperty("CardImage4", "hidden", true);
    setProperty("CardImage4FlipLeft", "hidden", false);
    setTimeout(function() {
      setProperty("CardImage4FlipLeft", "hidden", true);
      setProperty("CardImage4FlipSide", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage4FlipSide", "hidden", true);
      setProperty("CardImage4", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("Clicker4", "hidden", false);
    }, 250);
    Card4Click = true;
  } else {
    setProperty("Clicker4", "hidden", true);
    setTimeout(function() {
      setProperty("CardImage4", "hidden", true);
      setProperty("CardImage4FlipRight", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage4FlipRight", "hidden", true);
      setProperty("CardImage4FlipSide", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("CardImage4FlipSide", "hidden", true);
      setProperty("CardImage4", "hidden", false);
    }, 300);
    Card4Click = false;
  }
}

var Card5Click = false;
onEvent("CardImage5"  , "click", function( ) {
  RandomCardLayout();
  FlipCard5();
  if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  if (getImageURL("Clicker5") == Star) {
    scoreClicker = scoreClicker + 1;
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    setText("ScoreClickerLabel", scoreClicker);
  } else if ((getImageURL("Clicker5") == Bomb)) {
    Lives = Lives - 1;
    playSound("assets/category_explosion/8bit_explosion.mp3");
    setText("LivesClickerLabel", Lives);
  } else {
    Lives = Lives - 1;
    playSound("assets/category_digital/failure.mp3");
    setText("LivesClickerLabel", Lives);
  }
  setTimeout(function() {
    FlipCard5();
  }, 1000);
});
onEvent("Clicker5"  , "click", function( ) {
  RandomCardLayout();
  FlipCard5();
});

function FlipCard5() {
  if (Card5Click == false) {
    setProperty("CardImage5", "hidden", true);
    setProperty("CardImage5FlipLeft", "hidden", false);
    setTimeout(function() {
      setProperty("CardImage5FlipLeft", "hidden", true);
      setProperty("CardImage5FlipSide", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage5FlipSide", "hidden", true);
      setProperty("CardImage5", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("Clicker5", "hidden", false);
    }, 250);
    Card5Click = true;
  } else {
    setProperty("Clicker5", "hidden", true);
    setTimeout(function() {
      setProperty("CardImage5", "hidden", true);
      setProperty("CardImage5FlipRight", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage5FlipRight", "hidden", true);
      setProperty("CardImage5FlipSide", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("CardImage5FlipSide", "hidden", true);
      setProperty("CardImage5", "hidden", false);
    }, 300);
    Card5Click = false;
  }
}

var Card6Click = false;
onEvent("CardImage6"  , "click", function( ) {
  RandomCardLayout();
  FlipCard6();
  if (currentGame !== "clicker" || !ClickerGameRunning) {
  return ;
  }
  if (getImageURL("Clicker6") == Star) {
    scoreClicker = scoreClicker + 1;
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    setText("ScoreClickerLabel", scoreClicker);
  } else if ((getImageURL("Clicker6") == Bomb)) {
    Lives = Lives - 1;
    playSound("assets/category_explosion/8bit_explosion.mp3");
    setText("LivesClickerLabel", Lives);
  } else {
    Lives = Lives - 1;
    playSound("assets/category_digital/failure.mp3");
    setText("LivesClickerLabel", Lives);
  }
  setTimeout(function() {
    FlipCard6();
  }, 1000);
});
onEvent("Clicker6"  , "click", function( ) {
  RandomCardLayout();
  FlipCard6();
});

function FlipCard6() {
  if (Card6Click == false) {
    setProperty("CardImage6", "hidden", true);
    setProperty("CardImage6FlipLeft", "hidden", false);
    setTimeout(function() {
      setProperty("CardImage6FlipLeft", "hidden", true);
      setProperty("CardImage6FlipSide", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage6FlipSide", "hidden", true);
      setProperty("CardImage6", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("Clicker6", "hidden", false);
    }, 250);
    Card6Click = true;
  } else {
    setProperty("Clicker6", "hidden", true);
    setTimeout(function() {
      setProperty("CardImage6", "hidden", true);
      setProperty("CardImage6FlipRight", "hidden", false);
    }, 100);
    setTimeout(function() {
      setProperty("CardImage6FlipRight", "hidden", true);
      setProperty("CardImage6FlipSide", "hidden", false);
    }, 200);
    setTimeout(function() {
      setProperty("CardImage6FlipSide", "hidden", true);
      setProperty("CardImage6", "hidden", false);
    }, 300);
    Card6Click = false;
  }
}

function stopClicker() {
  PongGameRunning = false;
  stopTimedLoop(ClickerLoop);
  stopTimedLoop(ClickerTimerLoop);
}








// CHASER GAME CODE:
// VARIABLES
// Game:
var scoreChaser = 0;
var BestScoreCHASER = 0;
var ChaserGameRunning = true;
var LivesChaser = 3;

// MENU:
onEvent("PlayChaserBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/progression.mp3");
  playSound("assets/category_loops/show_me_a_hero_middle_loop.mp3", true);
  currentGame = "chaser";
  scoreChaser = 0;
  startChaser();
  startChaser2();
  setText("ScoreChaserLabel", scoreChaser);
  setScreen("ChaserGame");
});
onEvent("MenuChaserBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/progression.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  stopChaser();
  setScreen("MainMenu");
});
onEvent("HowToChaserBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "chaserHowTo";
  setScreen("ChaserHOWTO");
});
onEvent("HowToBackChaserBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "chaserMENU";
  setScreen("ChaserMENU");
});

// TIMER:
var ChaserGameRunning = false;
var TimeLoopChaser = 60;
var ChaserTimerLoop = 60;
function ChaserTimer() {
  stopTimedLoop(ChaserTimerLoop);
  ChaserTimerLoop = timedLoop(1000, function() {
  if (!ChaserGameRunning) {
    return;
  }
  TimeLoopChaser = TimeLoopChaser - 1;
  setText("TimeChaserLabel", TimeLoopChaser);
  if (TimeLoopChaser <= 0) {
    ChaserGameRunning = false;
    setScreen("ChaserRESTART");
    setText("RestartScoreChaserLabel", scoreChaser);
  }
  });
}

//Play Game: 
onEvent("PlayChaserBUTTON" || "RestartChaserBUTTON", "click", function() {
  TimeLoopChaser = 60;
  ChaserGameRunning = true;
  startChaser();
  startChaser2();
  setScreen("ChaserGame");
});
// Menu Button:
onEvent("MenuRestartChaserBUTTON", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_loops/show_me_a_hero_middle_loop.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  ChaserGameRunning = false;
  scoreChaser = 0;
  LivesChaser = 3;
  TimeLoopChaser = 60;
  setText("LivesChaserLabel", LivesChaser);
  setText("ScoreChaserLabel", scoreChaser);
  stopChaser();
  setScreen("MainMenu");
  currentGame = "menu";
});

//GAME CODE: 
// Loop:
var ChaserLoop;
function startChaser() {
  ChaserGameRunning = true;
  stopTimedLoop(ChaserLoop);
  ChaserTimer();
  ChaserLoop = timedLoop(1000, function() {
    if (currentGame !== "chaser" || !ChaserGameRunning) {
  return ;
  }
  setText("LivesChaserLabel", LivesChaser);
  if (LivesChaser <= 0) {
    ChaserGameRunning = false;
    setText("RestartScoreChaserLabel", scoreChaser);
    setScreen("ChaserRESTART");
  }
  // BEST SCORE:
  if (scoreChaser > BestScoreCHASER) {
    BestScoreCHASER = scoreChaser;
    setText("BestScoreChaserLabel", BestScoreCHASER);
  }
});
}

var ChaserLoop2;
function startChaser2() {
  ChaserGameRunning = true;
  stopTimedLoop(ChaserLoop2);
  ChaserLoop2 = timedLoop(1500, function() {
    if (currentGame !== "chaser" || !ChaserGameRunning) {
    return ;
    }
    setPosition("RunningMan", randomNumber(0, 250), randomNumber(0, 350), 115, 120);
  });
}

onEvent("RunningMan", "click", function( ) {
  if (currentGame !== "chaser" || !ChaserGameRunning) {
  return ;
  }
  scoreChaser = scoreChaser + 1;
  playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
  ChaserGameRunning = true;
  setText("ScoreChaserLabel", scoreChaser);
  setPosition("RunningMan", randomNumber(0, 250), randomNumber(0, 350), 115, 120);
});
onEvent("TrackBackground", "click", function( ) {
  if (currentGame !== "chaser" || !ChaserGameRunning) {
  return ;
  }
  LivesChaser = LivesChaser - 1;
  setText("LivesChaserLabel", LivesChaser);
});

// RESTART:
onEvent("RestartChaserBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  scoreChaser = 0;
  LivesChaser = 3;
  setText("LivesChaserLabel", LivesChaser);
  setText("ScoreChaserLabel", scoreChaser);
  TimeLoopChaser = 60;
  ChaserGameRunning = true;
  currentGame = "chaser";
  setScreen("ChaserGame");
});

//  STOP GAME:
function stopChaser() {
  PongGameRunning = false;
  stopTimedLoop(ChaserLoop);
  stopTimedLoop(ChaserLoop2);
  stopTimedLoop(ChaserTimerLoop);
}









// PIXEL ART GAME CODE:
// VARIABLES
// Items:
var SelectedC = "";
// Game:
var ArtGameRunning = true;

// MENU:
onEvent("PlayPixelBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_loops/pulsating_discovery_loop1.mp3");
  playSound("assets/category_background/stride.mp3", true);
  currentGame = "art";
  setScreen("ArtGame");
});
onEvent("MenuPixelBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_loops/pulsating_discovery_loop1.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  setScreen("MainMenu");
});
onEvent("HowToPixelBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "artHowTo";
  setScreen("ArtHOWTO");
});
onEvent("HowToBackArtBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "artMENU";
  setScreen("ArtMENU");
});
onEvent("ArtMenuBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/stride.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  setScreen("MainMenu");
});
onEvent("ClearArtBUTTON", "click", function( ) {
  if (currentGame !== "art" || !ArtGameRunning) {
  return ;
  }
  playSound("assets/category_retro/retro_game_click.mp3");
});

//GAME CODE: 
onEvent("C1", "click", function( ) {
  SelectedC = 1;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C1", "background-color", "white");
  });
});
onEvent("C2", "click", function( ) {
  SelectedC = 2;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C2", "background-color", "white");
  });
});
onEvent("C3", "click", function( ) {
  SelectedC = 3;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C3", "background-color", "white");
  });
});
onEvent("C4", "click", function( ) {
  SelectedC = 4;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C4", "background-color", "white");
  });
});
onEvent("C5", "click", function( ) {
  SelectedC = 5;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C5", "background-color", "white");
  });
});
onEvent("C6", "click", function( ) {
  SelectedC = 6;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C6", "background-color", "white");
  });
});
onEvent("C7", "click", function( ) {
  SelectedC = 7;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C7", "background-color", "white");
  });
});
onEvent("C8", "click", function( ) {
  SelectedC = 8;
  if (currentGame !== "art" || !ArtGameRunning) {
  return ;
  }
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C8", "background-color", "white");
  });
});
onEvent("C9", "click", function( ) {
  SelectedC = 9;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C9", "background-color", "white");
  });
});
onEvent("C10", "click", function( ) {
  SelectedC = 10;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C10", "background-color", "white");
  });
});
onEvent("C11", "click", function( ) {
  SelectedC = 11;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C11", "background-color", "white");
  });
});
onEvent("C12", "click", function( ) {
  SelectedC = 12;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C12", "background-color", "white");
  });
});
onEvent("C13", "click", function( ) {
  SelectedC = 13;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C13", "background-color", "white");
  });
});
onEvent("C14", "click", function( ) {
  SelectedC = 14;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C14", "background-color", "white");
  });
});
onEvent("C15", "click", function( ) {
  SelectedC = 15;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C15", "background-color", "white");
  });
});
onEvent("C16", "click", function( ) {
  SelectedC = 16;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C16", "background-color", "white");
  });
});
onEvent("C17", "click", function( ) {
  SelectedC = 17;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C17", "background-color", "white");
  });
});
onEvent("C18", "click", function( ) {
  SelectedC = 18;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C18", "background-color", "white");
  });
});
onEvent("C19", "click", function( ) {
  SelectedC = 19;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C19", "background-color", "white");
  });
});
onEvent("C20", "click", function( ) {
  SelectedC = 20;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C20", "background-color", "white");
  });
});
onEvent("C21", "click", function( ) {
  SelectedC = 21;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C21", "background-color", "white");
  });
});
onEvent("C22", "click", function( ) {
  SelectedC = 22;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C22", "background-color", "white");
  });
});
onEvent("C23", "click", function( ) {
  SelectedC = 23;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C23", "background-color", "white");
  });
});
onEvent("C24", "click", function( ) {
  SelectedC = 24;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C24", "background-color", "white");
  });
});
onEvent("C25", "click", function( ) {
  SelectedC = 25;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C25", "background-color", "white");
  });
});
onEvent("C26", "click", function( ) {
  SelectedC = 26;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C26", "background-color", "white");
  });
});
onEvent("C27", "click", function( ) {
  SelectedC = 27;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C27", "background-color", "white");
  });
});
onEvent("C28", "click", function( ) {
  SelectedC = 28;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C28", "background-color", "white");
  });
});
onEvent("C29", "click", function( ) {
  SelectedC = 29;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C29", "background-color", "white");
  });
});
onEvent("C30", "click", function( ) {
  SelectedC = 30;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C30", "background-color", "white");
  });
});
onEvent("C31", "click", function( ) {
  SelectedC = 31;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C31", "background-color", "white");
  });
});
onEvent("C32", "click", function( ) {
  SelectedC = 32;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C32", "background-color", "white");
  });
});
onEvent("C33", "click", function( ) {
  SelectedC = 33;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C33", "background-color", "white");
  });
});
onEvent("C34", "click", function( ) {
  SelectedC = 34;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C34", "background-color", "white");
  });
});
onEvent("C35", "click", function( ) {
  SelectedC = 35;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C35", "background-color", "white");
  });
});
onEvent("C36", "click", function( ) {
  SelectedC = 36;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C36", "background-color", "white");
  });
});
onEvent("C37", "click", function( ) {
  SelectedC = 37;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C37", "background-color", "white");
  });
});
onEvent("C38", "click", function( ) {
  SelectedC = 38;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C38", "background-color", "white");
  });
});
onEvent("C39", "click", function( ) {
  SelectedC = 39;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C39", "background-color", "white");
  });
});
onEvent("C40", "click", function( ) {
  SelectedC = 40;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C40", "background-color", "white");
  });
});
onEvent("C41", "click", function( ) {
  SelectedC = 41;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C41", "background-color", "white");
  });
});
onEvent("C42", "click", function( ) {
  SelectedC = 42;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C42", "background-color", "white");
  });
});
onEvent("C43", "click", function( ) {
  SelectedC = 43;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C43", "background-color", "white");
  });
});
onEvent("C44", "click", function( ) {
  SelectedC = 44;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C44", "background-color", "white");
  });
});
onEvent("C45", "click", function( ) {
  SelectedC = 45;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C45", "background-color", "white");
  });
});
onEvent("C46", "click", function( ) {
  SelectedC = 46;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C46", "background-color", "white");
  });
});
onEvent("C47", "click", function( ) {
  SelectedC = 47;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C47", "background-color", "white");
  });
});
onEvent("C48", "click", function( ) {
  SelectedC = 48;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C48", "background-color", "white");
  });
});
onEvent("C49", "click", function( ) {
  SelectedC = 49;
  onEvent("ClearArtBUTTON", "click", function( ) {
    setProperty("C49", "background-color", "white");
  });
});

onEvent("Colour1", "click", function( ) {
  setProperty("C" + SelectedC, "background-color", "black");
});
onEvent("Colour2", "click", function( ) {
  setProperty("C" + SelectedC, "background-color", "white");
});
onEvent("Colour3", "click", function( ) {
  setProperty("C" + SelectedC, "background-color", "orange");
});
onEvent("Colour4", "click", function( ) {
  setProperty("C" + SelectedC, "background-color", rgb(0, 165, 255));
});
onEvent("Colour5", "click", function( ) {
  setProperty("C" + SelectedC, "background-color", "red");
});











// Crossword GAME CODE:
// VARIABLES
// Game:
var scoreCrossword = 0;
var CrosswordGameRunning = true;

// MENU:
onEvent("PlayCrosswordBUTTON", "click", function( ) {
  ResetCrossword();
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/fantasy.mp3");
  playSound("assets/category_loops/pulsating_discovery_loop1.mp3", true);
  currentGame = "crossword";
  startCrossword();
  setProperty("DownHintsText", "hidden", false);
  setProperty("AcrossTextHints", "hidden", true);
  setScreen("CrosswordGame");
});
onEvent("MenuCrosswordBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/fantasy.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  stopCrossword();
  setScreen("MainMenu");
});
onEvent("HowToCrosswordBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "crosswordHowTo";
  setScreen("CrosswordHOWTO");
});
onEvent("CrosswordHowToBackBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "crosswordMENU";
  setScreen("CrosswordMENU");
});

  // TIMER:
var CrosswordGameRunning = false;
var TimeLoopCrossword = 90;
var CrosswordTimerLoop = 90;
function CrosswordTimer() {
  stopTimedLoop(CrosswordTimerLoop);
  CrosswordTimerLoop = timedLoop(1000, function() {
  if (!CrosswordGameRunning) {
    return;
  }
TimeLoopCrossword = TimeLoopCrossword - 1;
setText("TimeLeftCrosswordLabel", TimeLoopCrossword);
if (TimeLoopCrossword <= 0) {
    CrosswordGameRunning = false;
    setScreen("CrosswordRESTART");
  }
  });
}

//Play Game: 
onEvent("PlayCrosswordBUTTON" || "RestartButtonCrossword", "click", function() {
  TimeLoopCrossword = 90;
  CrosswordGameRunning = true;
  startCrossword();
  setScreen("CrosswordGame");
});
// Menu Button:
onEvent("MenuRestartCrosswordBUTTON", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_loops/pulsating_discovery_loop1.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  CrosswordGameRunning = false;
  stopCrossword();
  setScreen("MainMenu");
  currentGame = "menu";
});

onEvent("AcrossHintsBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  setProperty("DownHintsText", "hidden", true);
  setProperty("AcrossTextHints", "hidden", false);
});
onEvent("DownHintsBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  setProperty("AcrossTextHints", "hidden", true);
  setProperty("DownHintsText", "hidden", false);
});

//GAME CODE: 
// GAME CODE:
// Loop:
var CrosswordLoop;
function startCrossword() {
  CrosswordGameRunning = true;
  stopTimedLoop(CrosswordLoop);
  CrosswordTimer();
  CrosswordLoop = timedLoop(1000, function() {
    if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  if (scoreCrossword >= 23) {
    CrosswordGameRunning = false;
    setScreen("CrosswordRESTART");
    setProperty("YouLoseImageTEXT", "hidden", true);
    setProperty("YouWinImageTEXT", "hidden", false);
  } else {
    setProperty("YouWinImageTEXT", "hidden", true);
    setProperty("YouLoseImageTEXT", "hidden", false);
  }
});
}

onEvent("text_input1", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT1();
});
function CheckT1() {
  var textInput1 = getText("text_input1");
  if (textInput1 == "d" || textInput1 == "D") {
    setProperty("text_input1", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input1", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input2", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT2();
});
function CheckT2() {
  var textInput2 = getText("text_input2");
  if (textInput2 == "e" || textInput2 == "E") {
    setProperty("text_input2", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input2", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input3", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT3();
});
function CheckT3() {
  var textInput3 = getText("text_input3");
  if (textInput3 == "v" || textInput3 == "V") {
    setProperty("text_input3", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input3", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input4", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT4();
});
function CheckT4() {
  var textInput4 = getText("text_input4");
  if (textInput4 == "i" || textInput4 == "I") {
    setProperty("text_input4", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input4", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input5", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT5();
});
function CheckT5() {
  var textInput5 = getText("text_input5");
  if (textInput5 == "c" || textInput5 == "C") {
    setProperty("text_input5", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input5", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input6", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT6();
});
function CheckT6() {
  var textInput6 = getText("text_input6");
  if (textInput6 == "e" || textInput6 == "E") {
    setProperty("text_input6", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input6", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input7", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT7();
});
function CheckT7() {
  var textInput7 = getText("text_input7");
  if (textInput7 == "n" || textInput7 == "N") {
    setProperty("text_input7", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input7", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input8", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT8();
});
function CheckT8() {
  var textInput8 = getText("text_input8");
  if (textInput8 == "p" || textInput8 == "P") {
    setProperty("text_input8", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input8", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input9", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT9();
});
function CheckT9() {
  var textInput9 = getText("text_input9");
  if (textInput9 == "u" || textInput9 == "U") {
    setProperty("text_input9", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input9", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input10", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT10();
});
function CheckT10() {
  var textInput10 = getText("text_input10");
  if (textInput10 == "t" || textInput10 == "T") {
    setProperty("text_input10", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input10", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input11", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT11();
});
function CheckT11() {
  var textInput11 = getText("text_input11");
  if (textInput11 == "r" || textInput11 == "R") {
    setProperty("text_input11", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input11", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input12", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT12();
});
function CheckT12() {
  var textInput12 = getText("text_input12");
  if (textInput12 == "r" || textInput12 == "R") {
    setProperty("text_input12", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input12", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input13", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT13();
});
function CheckT13() {
  var textInput13 = getText("text_input13");
  if (textInput13 == "o" || textInput13 == "O") {
    setProperty("text_input13", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input13", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input14", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT14();
});
function CheckT14() {
  var textInput14 = getText("text_input14");
  if (textInput14 == "r" || textInput14 == "R") {
    setProperty("text_input14", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input14", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input15", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT15();
});
function CheckT15() {
  var textInput15 = getText("text_input15");
  if (textInput15 == "s" || textInput15 == "S") {
    setProperty("text_input15", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input15", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input16", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT16();
});
function CheckT16() {
  var textInput16 = getText("text_input16");
  if (textInput16 == "b" || textInput16 == "B") {
    setProperty("text_input16", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input16", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input17", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT17();
});
function CheckT17() {
  var textInput17 = getText("text_input17");
  if (textInput17 == "s" || textInput17 == "S") {
    setProperty("text_input17", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input17", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input18", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT18();
});
function CheckT18() {
  var textInput18 = getText("text_input18");
  if (textInput18 == "s" || textInput18 == "S") {
    setProperty("text_input18", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input18", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input19", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT19();
});
function CheckT19() {
  var textInput19 = getText("text_input19");
  if (textInput19 == "q" || textInput19 == "Q") {
    setProperty("text_input19", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input19", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input20", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT20();
});
function CheckT20() {
  var textInput20 = getText("text_input20");
  if (textInput20 == "l" || textInput20 == "L") {
    setProperty("text_input20", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input20", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input21", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT21();
});
function CheckT21() {
  var textInput21 = getText("text_input21");
  if (textInput21 == "s" || textInput21 == "S") {
    setProperty("text_input21", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input21", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input22", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT22();
});
function CheckT22() {
  var textInput22 = getText("text_input22");
  if (textInput22 == "u" || textInput22 == "U") {
    setProperty("text_input22", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input22", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}
onEvent("text_input23", "change", function() {
  if (currentGame !== "crossword" || !CrosswordGameRunning) {
  return ;
  }
  CheckT23();
});
function CheckT23() {
  var textInput23 = getText("text_input23");
  if (textInput23 == "r" || textInput23 == "R") {
    setProperty("text_input23", "background-color", "#5cbd18");
    playSound("assets/category_points/vibrant_game_ding_touch_1.mp3");
    scoreCrossword = scoreCrossword + 1;
  } else {
    setProperty("text_input23", "background-color", "white");
    playSound("assets/category_digital/failure.mp3");
  }
}

// RESTART:
onEvent("RestartButtonCrossword", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  TimeLoopCrossword = 90;
  scoreCrossword = 0;
  CrosswordGameRunning = true;
  currentGame = "crossword";
  setProperty("DownHintsText", "hidden", false);
  setProperty("AcrossTextHints", "hidden", true);
  ResetCrossword();
  setScreen("CrosswordGame");
});

function ResetCrossword() {
  scoreCrossword = 0;
  CrosswordGameRunning = true;
  setProperty("text_input1", "background-color", "white");
  setText("text_input1", "");
  setProperty("text_input2", "background-color", "white");
  setText("text_input2", "");
  setProperty("text_input3", "background-color", "white");
  setText("text_input3", "");
  setProperty("text_input4", "background-color", "white");
  setText("text_input4", "");
  setProperty("text_input5", "background-color", "white");
  setText("text_input5", "");
  setProperty("text_input6", "background-color", "white");
  setText("text_input6", "");
  setProperty("text_input7", "background-color", "white");
  setText("text_input7", "");
  setProperty("text_input8", "background-color", "white");
  setText("text_input8", "");
  setProperty("text_input9", "background-color", "white");
  setText("text_input9", "");
  setProperty("text_input10", "background-color", "white");
  setText("text_input10", "");
  setProperty("text_input11", "background-color", "white");
  setText("text_input11", "");
  setProperty("text_input12", "background-color", "white");
  setText("text_input12", "");
  setProperty("text_input13", "background-color", "white");
  setText("text_input13", "");
  setProperty("text_input14", "background-color", "white");
  setText("text_input14", "");
  setProperty("text_input15", "background-color", "white");
  setText("text_input15", "");
  setProperty("text_input16", "background-color", "white");
  setText("text_input16", "");
  setProperty("text_input17", "background-color", "white");
  setText("text_input17", "");
  setProperty("text_input18", "background-color", "white");
  setText("text_input18", "");
  setProperty("text_input19", "background-color", "white");
  setText("text_input19", "");
  setProperty("text_input20", "background-color", "white");
  setText("text_input20", "");
  setProperty("text_input21", "background-color", "white");
  setText("text_input21", "");
  setProperty("text_input22", "background-color", "white");
  setText("text_input22", "");
  setProperty("text_input23", "background-color", "white");
  setText("text_input23", "");
}

function stopCrossword() {
  PongGameRunning = false;
  stopTimedLoop(CrosswordLoop);
  stopTimedLoop(CrosswordTimerLoop);
}








// FORGER GAME CODE:
// VARIABLES
var scoreForger = 0;
var BestScoreFORGER = 0;
var ForgerGameRunning = true;
var Lift = -12;
var Gravity = 1;
var Speed = 0;
var BarY = 285;

// MENU:
onEvent("PlayForgerMenuBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_nature/forest_woodland_ambience.mp3");
  playSound("assets/category_background/gametime.mp3", true);
  currentGame = "forger";
  startForger();
  startForger2();
  startForger3();
  startForger4();
  setScreen("ForgerGame");
});
onEvent("ForgerMenuBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_nature/forest_woodland_ambience.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  currentGame = "menu";
  stopForger();
  setScreen("MainMenu");
});
onEvent("ForgerHowToBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "forgerHowTo";
  setScreen("ForgerHOWTO");
});
onEvent("ForgerBackBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  currentGame = "forgerMENU";
  setScreen("ForgerMENU");
});

// TIMER:
var ForgerGameRunning = false;
var TimeLoopForger = 60;
var ForgerTimerLoop = 60;
function ForgerTimer() {
  stopTimedLoop(ForgerTimerLoop);
  ForgerTimerLoop = timedLoop(1000, function() {
  if (!ForgerGameRunning) {
    return;
  }
TimeLoopForger = TimeLoopForger - 1;
setText("ForgerTimeLabel", TimeLoopForger);
if (TimeLoopForger <= 0) {
    ForgerGameRunning = false;
    setScreen("ForgerRESTART");
    setText("ForgerRestartScoreLabel", scoreForger);
  }
});
}

//Play Game: 
onEvent("PlayForgerMenuBUTTON" || "RestartForgerBUTTON", "click", function() {
  TimeLoopForger = 60;
  ForgerGameRunning = true;
  startForger();
  startForger2();
  startForger3();
  startForger4();
  setScreen("ForgerGame");
});
// Menu Button:
onEvent("MenuForgerRestartBUTTON", "click", function() {
  playSound("assets/category_retro/retro_game_click.mp3");
  stopSound("assets/category_background/gametime.mp3");
  playSound("assets/category_background/wavering_wind.mp3", true);
  ForgerGameRunning = false;
  stopForger();
  setScreen("MainMenu");
  currentGame = "menu";
});

//GAME CODE: 
// GAME CODE:
// Loop:
var ForgerLoop;
function startForger() {
  ForgerGameRunning = true;
  stopTimedLoop(ForgerLoop);
  ForgerTimer();
  ForgerLoop = timedLoop(200, function() {
    if (currentGame !== "forger" || !ForgerGameRunning) {
    return ;
    }
    // BEST SCORE:
    if (scoreForger > BestScoreFORGER) {
    BestScoreFORGER = scoreForger;
    setText("BestScoreForgerLabel", BestScoreFORGER);
    }
  });
}

onEvent("ForgerGame", "click", function() {
  Speed = Lift;
});

var ForgerLoop2;
function startForger2() {
  ForgerGameRunning = true;
  stopTimedLoop(ForgerLoop2);
  ForgerLoop2 = timedLoop(30, function() {
    if (currentGame !== "forger" || !ForgerGameRunning) {
    return ;
    }
    setText("ForgerScoreLabel", scoreForger);
    Speed = Speed + Gravity;
    BarY = BarY + Speed;
    if (BarY > 285) {
      BarY = 285;
      Speed = 0;
    }
    if (BarY < 50) {
      BarY = 50;
      Speed = 0;
    }
    setProperty("Pointer", "y", BarY);
  });
}

var ForgerLoop3;
function startForger3() {
  ForgerGameRunning = true;
  stopTimedLoop(ForgerLoop3);
  ForgerLoop3 = timedLoop(300, function() {
    if (currentGame !== "forger" || !ForgerGameRunning) {
    return ;
    }
    checkSuccess();
  });
}

var ForgerLoop4;
function startForger4() {
  ForgerGameRunning = true;
  stopTimedLoop(ForgerLoop4);
  ForgerLoop4 = timedLoop(1000, function() {
    if (currentGame !== "forger" || !ForgerGameRunning) {
    return ;
    }
    var NewY = randomNumber(87, 200);
    setProperty("Area", "y", NewY);
  });
}

function checkSuccess() {
  var PointerY = getProperty("Pointer", "y");
  var TargetY = getProperty("Area", "y");
  if (PointerY > TargetY && PointerY < TargetY + 50) {
    scoreForger = scoreForger + 1;
    HammerAnimated();
  }
}
function HammerAnimated() {
  setTimeout(function() {
    setProperty("Hammer2", "hidden", true);
    setProperty("Hammer1", "hidden", false);
  }, 200);
  setTimeout(function() {
    setProperty("Hammer1", "hidden", true);
    setProperty("Hammer2", "hidden", false);
    playSound("assets/category_hits/retro_game_simple_impact_2.mp3", false);
  }, 400);
}

// RESTART:
onEvent("RestartForgerBUTTON", "click", function( ) {
  playSound("assets/category_retro/retro_game_click.mp3");
  TimeLoopForger = 60;
  ForgerGameRunning = true;
  currentGame = "forger";
  scoreForger = 0;
  setScreen("ForgerGame");
});

//  STOP GAME:
function stopForger() {
  ForgerGameRunning = false;
  stopTimedLoop(ForgerLoop);
  stopTimedLoop(ForgerLoop2);
  stopTimedLoop(ForgerLoop3);
  stopTimedLoop(ForgerLoop4);
  stopTimedLoop(ForgerTimerLoop);
}
