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


// Echo user details and game statistics as a pipe-separated string
echo "$username|$name|$email|$password";

// Debugging messages (optional)
error_log("Debug message: PHP script accessed successfully.");
error_log("User: $username, Name: $name, Email: $email, Password: $password");
?>
