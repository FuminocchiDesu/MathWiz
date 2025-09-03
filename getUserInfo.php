<?php
// Start the session
session_start();

// Load the XML file
$xml = simplexml_load_file('users.xml');

// Find the user with the session username
$username = $_SESSION['username'];
$user = $xml->xpath("//user[@username='$username']")[0];

// Extract user details
$name = (string) $user->name; // Convert SimpleXMLElement to string
$email = (string) $user->email;
$password = (string) $user->password;

// Get user scores and highest level
$level1Score = (int) $user->levels->level[0]->score; // Get level 1 score
$level2Score = (int) $user->levels->level[1]->score; // Get level 2 score
$level3Score = (int) $user->levels->level[2]->score; // Get level 3 score
$level4Score = (int) $user->levels->level[3]->score; // Get level 4 score
$level5Score = (int) $user->levels->level[4]->score; // Get level 5 score
$highestLevelAchieved = (int) $user->highestLevel; // Get highest level achieved

// Echo user details and game statistics as a pipe-separated string
echo "$username|$name|$email|$password|$level1Score|$level2Score|$level3Score|$level4Score|$level5Score|$highestLevelAchieved";

// Debugging messages (optional)
error_log("Debug message: PHP script accessed successfully.");
error_log("User: $username, Name: $name, Email: $email, Password: $password");
error_log("Scores: $level1Score, $level2Score, $level3Score, $level4Score, $level5Score");
error_log("Highest Level: $highestLevelAchieved");
?>
