<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST["name"];
    $score = $_POST["score"];

    $file = "scores.txt";
    $data = $name . " - " . $score . PHP_EOL;

    file_put_contents($file, $data, FILE_APPEND);

    echo "Saved";
}

?>