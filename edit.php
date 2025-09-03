<?php
session_start(); // Start the session

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve and sanitize form inputs
    $newName = htmlspecialchars($_POST['name']);
    $newEmail = htmlspecialchars($_POST['email']);
    $newPassword = htmlspecialchars($_POST['password']);

    // Load XML and get users
    $xml = new DOMDocument();
    $xml->load("users.xml");
    $users = $xml->getElementsByTagName("user");

    // Find the user with the provided username
    foreach ($users as $user) {
        $uname = $user->getAttribute('username');
        if ($uname === $_SESSION['username']) {
            // Update user details
            $user->getElementsByTagName("name")[0]->nodeValue = $newName;
            $user->getElementsByTagName("email")[0]->nodeValue = $newEmail;
            $user->getElementsByTagName("password")[0]->nodeValue = $newPassword;
            break;
        }
    }

    // Save the updated XML file
    $xml->save("users.xml");

    // Respond with success message
    echo "User information updated successfully!";
} else {
    // Invalid request method
    http_response_code(405); // Method Not Allowed
    echo "Invalid request method.";
}
?>
