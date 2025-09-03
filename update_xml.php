<?php
// Start or resume the session
session_start();

// Check if the user is logged in (session username exists)
if (isset($_SESSION['username'])) {
    // Get the session username
    $sessionUsername = $_SESSION['username'];

    // Check if the XML data is sent via POST
    if (isset($_POST['xmlData']) && isset($_POST['score']) && isset($_POST['highestLevel'])) {
        // Get the XML data, score, and highest level from the POST request
        $xmlData = $_POST['xmlData'];
        $score = $_POST['score'];
        $highestLevel = $_POST['highestLevel'];

        // Path to your XML file
        $xmlFilePath = 'users.xml';

        // Check if the XML file exists
        if (file_exists($xmlFilePath)) {
            // Load the XML file
            $xml = new DOMDocument();
            $xml->preserveWhiteSpace = false;
            $xml->formatOutput = true;
            $xml->load($xmlFilePath);

            // Find the user element with the matching username
            $users = $xml->getElementsByTagName('user');
            foreach ($users as $user) {
                $username = $user->getAttribute('username');
                if ($username === $sessionUsername) {
                    // Update the score and highest level elements
                    $user->getElementsByTagName('highestLevel')->item(0)->nodeValue = $highestLevel;
                    
                    // Loop through levels to update scores
                    $levels = $user->getElementsByTagName('level');
                    foreach ($levels as $level) {
                        $levelId = $level->getAttribute('id');
                        // Check if the level ID matches the current level ID
                        if ($levelId == $highestLevel) {
                            $level->getElementsByTagName('score')->item(0)->nodeValue = $score;
                            break; // Exit the loop after updating the score
                        }
                    }

                    // Save the updated XML back to the file
                    $xml->save($xmlFilePath);

                    // Return a success message
                    echo "XML data for user $sessionUsername updated successfully. With score of $score";
                    exit; // Exit after successful update
                }
            }
            // Return an error message if the user is not found in the XML file
            echo "Error: User $sessionUsername not found in XML.";
        } else {
            // Return an error message if the XML file doesn't exist
            echo "Error: XML file not found.";
        }
    } else {
        // Return an error message if score and highest level are not provided
        echo "Error: Score and highest level not provided.";
    }
} else {
    // Return an error message if the user is not logged in
    echo "Error: User not logged in.";
}
?>
