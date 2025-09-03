<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Simple Math Game</title>
<script src="https://code.jquery.com/jquery-3.7.1.js" integrity="sha256-eKhayi8LEQwp4NKxN+CfCh+3qOVUtJn3QNZ0TciWLP4=" crossorigin="anonymous"></script>
  <script src="https://code.jquery.com/ui/1.13.3/jquery-ui.js" integrity="sha256-J8ay84czFazJ9wcTuSDLpPmwpMXOm573OUtZHPQqpEU=" crossorigin="anonymous"></script>
  <script src="script.js"></script>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
<link href="https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap" rel="stylesheet">

<link rel="stylesheet" href="styles.css">
<!-- PHP code to get session username -->
<?php
session_start(); // Start the session
if (isset($_SESSION['username'])) {
    $username = $_SESSION['username'];
    echo "<script>const sessionUsername = '$username';</script>"; // Echo the username into JavaScript
}
?>
<?php
$fileName = basename(__FILE__);

// Extract the level number from the file name
$level = filter_var($fileName, FILTER_SANITIZE_NUMBER_INT);

// Echo the level to be returned to JavaScript
echo "<script>const currentLevel = $level;</script>";
?>
</head>
<body>
  
  <div class="container">
    <div class="logo">
      <img src="logo.png" alt="Logo">
    </div>
    <div class="back-button">
      <button onclick="location.href='menu.html'">Main Menu</button>
    </div>
    <div id="levelText">
      Level 4
    
    </div> 
    <div id="lives">Lives: <span id="lives-count"></span></div>
  </div>

  <div id="content">
    <div class="mathQuestion">
        <span class="questionText">(4 + 5) - 2 =</span>
        <div class="answerBox" data-answer="7">?</div>
        <span class="questionText">(7 - 3) + 7 =</span>
        <div class="answerBox" data-answer="11">?</div>
        <span class="questionText">(7-5) &times; (9 + 3) =</span>
        <div class="answerBox" data-answer="24">?</div>
        <span class="questionText">(66 + 3) &divide; (55 + 14) =</span>
        <div class="answerBox" data-answer="1">?</div>

    </div>
    </div>
    <div class="answerChoices">
      <div class="answerChoice"><span>9</span></div>
    <div class="answerChoice"><span>24</span></div>
    <div class="answerChoice"><span>55</span></div>
    <div class="answerChoice"><span>11</span></div>
    <div class="answerChoice"><span>7</span></div>
    <div class="answerChoice"><span>15</span></div>
    <div class="answerChoice"><span>1</span></div>
    </div>
  </div>

  <!-- Congratulations Modal -->
  <div id="myModal" class="modal" style="display: none;">
    <!-- Modal content -->
  <div class="modal-content">
    <div class="modal-header">
      <h2>Congratulations!</h2>
    </div>
    <div class="modal-body">
      <p>You completed the level!</p>
      <p>Your Score: <span id="modalScore"></span></p>
    </div>
    <div class="modal-footer">
      <button onclick="location.href='lvl4.php'">Retry</button>
      <button onclick="location.href='lvl5.php'">Next Level</button>
    </div>
  </div>
  </div>

  <!-- Game Over Modal -->
  <div id="gameOverModal" class="modal" style="display: none;">
<!-- Modal content -->
<div class="modal-content">
  <div class="modal-header">
    <h2>Game Over!</h2>
  </div>
  <div class="modal-body">
    <p>You have run out of lives.</p>
  </div>
  <div class="modal-footer">
    <button id="retryGameOver">Retry</button>
  </div>
</div>  </div>

  <div class="bg"></div>

</body>
</html>
