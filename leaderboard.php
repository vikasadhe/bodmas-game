<?php

$file = "scores.txt";

echo "<h2>🏆 Leaderboard</h2>";

if (file_exists($file)) {
    $scores = file($file, FILE_IGNORE_NEW_LINES);

    rsort($scores);

    foreach ($scores as $s) {
        echo "<p>$s</p>";
    }
} else {
    echo "No scores yet.";
}

?>