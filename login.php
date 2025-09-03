<?php
session_start(); // Start the session

// Check if the request method is POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect username and password from the POST request
    $username = $_POST["username"];
    $password = $_POST["password"];

    // Load XML file
    $xml = new DOMDocument();
    $xml->load("users.xml");

    // Search for user in XML
    $users = $xml->getElementsByTagName("user");
    $validUser = false;
    foreach ($users as $user) {
        // Retrieve the password from the XML for the current user
        $xmlPassword = $user->getElementsByTagName("password")[0]->nodeValue;
        if ($username == $user->getAttribute("username") && $password == $xmlPassword) {
            $validUser = true;
            $_SESSION['username'] = $username; // Store the username in the session
            break;
        }
    }

    if ($validUser) {
        // Echo a success message for valid login
        echo "success";
    } else {
        // Echo an error message for invalid credentials
        echo "Invalid username or password";
    }
} else {
    // Echo an error message for invalid request method
    echo "Invalid request method";
}
?>
