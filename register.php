<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST["username"];
    $name = $_POST["name"];
    $email = $_POST["email"];
    $password = $_POST["password"];
    $highestLevel = 0;

    $xml = new DOMDocument();
    $xml->preserveWhiteSpace = false;
    $xml->formatOutput = true;
    $xml->load('users.xml');

    $users = $xml->getElementsByTagName('user');
    $userExists = false;

    foreach ($users as $user) {
        if ($user->getAttribute('username') == $username) {
            $userExists = true;
            break;
        }
    }

    if ($userExists) {
        echo 'exists';
    } else {
        $newUser = $xml->createElement('user');
        $newUser->setAttribute('username', $username);
        $newUser->appendChild($xml->createElement('name', $name));
        $newUser->appendChild($xml->createElement('email', $email));
        $newUser->appendChild($xml->createElement('password', $password));

        $levels = $xml->createElement('levels');
        for ($i = 1; $i <= 5; $i++) {
            $level = $xml->createElement('level');
            $level->setAttribute('id', $i);
            $level->appendChild($xml->createElement('score', 0));
            $levels->appendChild($level);
        }
        $newUser->appendChild($levels);
        $newUser->appendChild($xml->createElement('highestLevel', $highestLevel));

        $xml->documentElement->appendChild($newUser);

        $xml->save('users.xml');

        echo 'success';
    }
}
?>
