console.log("Balatro Quiz ready")

//variables for the quiz
let playerName = ""
let currentIndex = 0
let correctCount = 0
let score = 0
let streak = 0
let bestScore = 0
let answered = false
let results = []

//An array containing all 8 true or false questions
const questions =
    ["There are more than 150 jokers in Balatro.", //false
        "Ante 16 requires more than 1 Billion chips", //true
        "You can play Balatro on a mobile phone.", //true
        "Planet cards upgrade your Jokers.", //false
        "The Glass Card has a chance to destroy itself when scored.", //true
        "Gold cards give money when scored.", //false
        "The most played hand in Balatro is a flush.", //true
        "Balatro has done a collab with The Binding Of Isaac."] //true
//An array containing all 8 answers to the questions
const answers =
    [false,
        true,
        true,
        false,
        true,
        false,
        true,
        true]

const startButton = document.getElementById("start-button");
const nameInput = document.getElementById("name-input");
const startMessage = document.getElementById("start-message");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");

const title = document.getElementById("title");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question");
const feedback = document.getElementById("feedback");

const trueButton = document.getElementById("true-button");
const falseButton = document.getElementById("false-button");
const nextButton = document.getElementById("next-button");
const scoreText = document.getElementById("score");

const resultScreen = document.getElementById("result-screen");
const resultText = document.getElementById("result");
const againButton = document.getElementById("again-button");
const bestScoreText = document.getElementById("best-score");
const answersList = document.getElementById("answers-list");

//shows the progress with the questions
function showQuestion() {
    progress.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
    questionText.textContent = questions[currentIndex];
    feedback.textContent = "";
}
//switches from the start screen to the questions
startButton.addEventListener("click", function() {
    if (nameInput.value === "") {
        startMessage.textContent = "Please enter your name.";
    } else {
        playerName = nameInput.value;
        title.textContent = "Good luck, " + playerName + "!";
        startScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");
        showQuestion();
    }
});
function isCorrect(userAnswer, correctAnswer) {
    return userAnswer === correctAnswer;
}
function checkAnswer(userAnswer) {
    if (answered === true) {
        return;
    }
    answered = true;
    const correct = isCorrect(userAnswer, answers[currentIndex]);
    results[currentIndex] = correct;
    if (correct) {
        correctCount++;
        streak++;
        if (streak >= 3) {
            score += 15;
            feedback.textContent = "Correct! +15";
        } else {
            score += 10;
            feedback.textContent = "Correct! +10";
        }
        feedback.classList.add("correct");
    } else {
        feedback.textContent = "Wrong.";
        feedback.classList.add("wrong");
        streak = 0;
    }
    scoreText.textContent = "Score: " + score;
}
trueButton.addEventListener("click", function() {
    checkAnswer(true);
});
falseButton.addEventListener("click", function() {
    checkAnswer(false);
});
nextButton.addEventListener("click", function() {
    if (answered === false) {
        return;
    }
    currentIndex++;
    answered = false;
    feedback.classList.remove("correct");
    feedback.classList.remove("wrong");
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});
function showResult() {
    const percentage = correctCount / questions.length * 100;
    let message;
    if (percentage >= 80) {
        message = "Great job!";
    } else if (percentage >= 50) {
        message = "Not bad.";
    } else {
        message = "Keep practising.";
    }
    resultText.textContent = playerName + ", you got " +
        correctCount + " of " + questions.length +
        " right (" + percentage.toFixed(0) +
        "%) and " + score + " points. " + message;
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    answersList.textContent = "";
    for (let i = 0; i < questions.length; i++) {
        const listItem = document.createElement("li");
        const mark = results[i] ? "✓ " : "✗ ";
        const correctAnswer = answers[i] ? "True" : "False";
        listItem.textContent = mark + questions[i] +
            " Correct answer: " + correctAnswer;
        answersList.appendChild(listItem);
    }
    if (correctCount === questions.length) {
        resultText.textContent += " PERFECT SCORE! You're a Balatro master!";
    }
    if (score > bestScore) {
        bestScore = score;
    }
    bestScoreText.textContent = "Best score: " + bestScore;
}
function resetGame() {
    currentIndex = 0;
    correctCount = 0;
    score = 0;
    streak = 0;
    answered = false;
    results = [];
    scoreText.textContent = "Score: 0";
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}
againButton.addEventListener("click", function() {
    resetGame();
});