let num1, num2, num3;
let correctAnswer = 0;
let score = 0;

function generateQuestion() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    num3 = Math.floor(Math.random() * 10) + 1;

    document.getElementById("question").innerText =
        `${num1} + ${num2} × ${num3}`;

    correctAnswer = num1 + (num2 * num3);

    generateOptions();
}

function generateOptions() {
    let options = new Set();
    options.add(correctAnswer);

    while (options.size < 4) {
        let wrong = correctAnswer + Math.floor(Math.random() * 10) - 5;
        options.add(wrong);
    }

    let optionsArray = Array.from(options).sort(() => Math.random() - 0.5);

    let buttons = document.querySelectorAll(".options button");
    buttons.forEach((btn, index) => {
        btn.innerText = optionsArray[index];
        btn.onclick = () => checkAnswer(optionsArray[index]);
    });
}

function checkAnswer(answer) {
    if (answer === correctAnswer) {
        document.getElementById("result").innerText = "✅ Correct!";
        score++;
    } else {
        document.getElementById("result").innerText = "❌ Wrong!";
    }

    document.getElementById("score").innerText = "Score: " + score;
}

function showSteps() {
    document.getElementById("steps").innerHTML = `
        Step 1: ${num2} × ${num3} = ${num2 * num3} <br>
        Step 2: ${num1} + ${num2 * num3} = ${correctAnswer}
    `;
}

function nextQuestion() {
    document.getElementById("result").innerText = "";
    document.getElementById("steps").innerText = "";
    generateQuestion();
}

function saveScore() {
    let username = document.getElementById("username").value;

    if (username === "") {
        alert("Enter your name!");
        return;
    }

    fetch("save_score.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "name=" + username + "&score=" + score
    })
    .then(res => res.text())
    .then(data => {
        alert("Score Saved!");
    });
}

window.onload = generateQuestion;