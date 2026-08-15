/* ==========================================
   SECTION NAVIGATION
========================================== */

function nextSection(sectionId) {

    const current = document.querySelector(".screen.active");

    if (current) {
        current.classList.remove("active");
    }

    const next = document.getElementById(sectionId);

    if (next) {

        next.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* ==========================================
   STUDENT INFORMATION
========================================== */

let selectedColor = "";
let selectedInterest = "";


/* COLOR SELECTION */

function chooseColor(button, color) {

    document
        .querySelectorAll(".color-choice")
        .forEach(item => {
            item.classList.remove("selected");
        });

    button.classList.add("selected");

    selectedColor = color;

    document.getElementById("selectedColor").textContent =
        "You chose " + color + "! 🎨";

}


/* INTEREST SELECTION */

function chooseInterest(button) {

    document
        .querySelectorAll(".interest-options button")
        .forEach(item => {
            item.classList.remove("selected");
        });

    button.classList.add("selected");

    selectedInterest = button.textContent.trim();

}


/* ==========================================
   CREATE STUDENT CARD
========================================== */

function createStudentCard() {

    const name =
        document.getElementById("studentName").value.trim();

    if (name === "") {

        alert("Please enter your name first! 😊");

        document.getElementById("studentName").focus();

        return;
    }


    const card =
        document.getElementById("studentCard");


    document.getElementById("cardName").textContent =
        name;


    document.getElementById("cardColor").textContent =
        selectedColor
            ? "🎨 " + selectedColor
            : "🎨 Favorite Color";


    document.getElementById("cardInterest").textContent =
        selectedInterest
            ? "⭐ " + selectedInterest
            : "⭐ Favorite Activity";


    card.classList.remove("hidden");

    launchConfetti();

}


/* ==========================================
   CLASSROOM PROMISE
========================================== */

function makePromise() {

    const button =
        document.getElementById("promiseButton");

    const message =
        document.getElementById("promiseMessage");

    const next =
        document.getElementById("rulesNext");


    button.style.display = "none";

    message.classList.remove("hidden");

    next.classList.remove("hidden");

    launchConfetti();

}


/* ==========================================
   COMPUTER QUIZ
========================================== */

const questions = [

    {
        icon: "🖱️",

        question:
            "Which part do we use to move the pointer?",

        answers: [
            "🖱️ Mouse",
            "🖨️ Printer",
            "🔊 Speaker"
        ],

        correct: 0
    },

    {
        icon: "⌨️",

        question:
            "Which part do we use to type letters and numbers?",

        answers: [
            "🖱️ Mouse",
            "⌨️ Keyboard",
            "🖥️ Monitor"
        ],

        correct: 1
    },

    {
        icon: "🖥️",

        question:
            "Which part shows pictures and words?",

        answers: [
            "🖥️ Monitor",
            "🖱️ Mouse",
            "⌨️ Keyboard"
        ],

        correct: 0
    },

    {
        icon: "🔊",

        question:
            "Which computer part helps us hear sounds?",

        answers: [
            "🖨️ Printer",
            "🔊 Speaker",
            "⌨️ Keyboard"
        ],

        correct: 1
    },

    {
        icon: "🖨️",

        question:
            "Which device prints our work on paper?",

        answers: [
            "🖨️ Printer",
            "🖱️ Mouse",
            "🖥️ Monitor"
        ],

        correct: 0
    }

];


let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;


/* LOAD QUESTION */

function loadQuestion() {

    const question =
        questions[currentQuestion];


    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    document.getElementById("progressFill").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;


    document.getElementById("quizIcon").textContent =
        question.icon;


    document.getElementById("questionText").textContent =
        question.question;


    const answerContainer =
        document.getElementById("answerButtons");


    answerContainer.innerHTML = "";


    question.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");

        button.textContent = answer;

        button.onclick = function () {

            checkAnswer(button, index === question.correct);

        };

        answerContainer.appendChild(button);

    });


    document.getElementById("quizFeedback").textContent = "";

    questionAnswered = false;

}


/* CHECK ANSWER */

function checkAnswer(button, correct) {

    if (questionAnswered) {
        return;
    }

    questionAnswered = true;


    if (correct) {

        button.classList.add("correct");

        document.getElementById("quizFeedback").innerHTML =
            "🎉 Great job! That's correct!";

        quizScore++;

        launchConfetti();

    } else {

        button.classList.add("wrong");

        document.getElementById("quizFeedback").innerHTML =
            "💡 Nice try! Let's remember this one.";

    }


    setTimeout(() => {

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            loadQuestion();

        } else {

            finishQuiz();

        }

    }, 1200);

}


/* FINISH QUIZ */

function finishQuiz() {

    document.getElementById("questionNumber").textContent =
        "Challenge Complete!";


    document.getElementById("progressFill").style.width =
        "100%";


    document.getElementById("quizIcon").textContent =
        "🏆";


    document.getElementById("questionText").textContent =
        `Amazing! You scored ${quizScore} out of ${questions.length}!`;


    document.getElementById("answerButtons").innerHTML = "";


    document.getElementById("quizFeedback").innerHTML =
        "🌟 You are becoming a Computer Explorer!";


    document
        .getElementById("challengeNext")
        .classList.remove("hidden");


    launchConfetti();

}


/* ==========================================
   FINAL CLASS COMPLETION
========================================== */

function completeClass() {

    const message =
        document.getElementById("finalMessage");


    message.classList.remove("hidden");


    launchConfetti();

    launchConfetti();

}


/* ==========================================
   CONFETTI EFFECT
========================================== */

function launchConfetti() {

    const container =
        document.getElementById("confetti");


    const pieces = 45;


    for (let i = 0; i < pieces; i++) {

        const piece =
            document.createElement("div");


        piece.classList.add("confetti-piece");


        piece.style.left =
            Math.random() * 100 + "%";


        piece.style.animationDelay =
            Math.random() * 0.8 + "s";


        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;


        const shapes = [
            "■",
            "●",
            "★"
        ];


        piece.textContent =
            shapes[Math.floor(Math.random() * shapes.length)];


        container.appendChild(piece);


        setTimeout(() => {

            piece.remove();

        }, 4000);

    }

}


/* ==========================================
   START QUIZ
========================================== */

loadQuestion();