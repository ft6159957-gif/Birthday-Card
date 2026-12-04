
const questions = [
    {
        question: "Do you love me?",
        options: [
            "Yes, so much ❤️",
            "Of course 💗",
            "More than you know 🥰"
        ]
    },

    {
        question: "When did I propose to you?",
        options: [
            "14 February",
            "2 October ❤️",
            "1 January"
        ]
    },

    {
        question: "What is my favourite thing about you?",
        options: [
            "Your Smile 😊",
            "Your Nature 💗",
            "Everything about you 🥰"
        ]
    },

    {
        question: "What makes our memories special?",
        options: [
            "Our Conversations 💬",
            "Our Funny Moments 😂",
            "Every Little Moment ❤️"
        ]
    },

    {
        question: "What do I wish for you?",
        options: [
            "Endless Happiness 🌸",
            "Success in Life ✨",
            "A Lifetime of Beautiful Memories 💕"
        ]
    }
];

let currentQuestion = 0;
let selectedAnswers = [];

function showQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("question-number").innerText =
        "Question " + (currentQuestion + 1) + " of 5";

    document.getElementById("question").innerText = q.question;

    document.getElementById("feedback").innerText = "";

    document.getElementById("next-button").disabled = true;

    const optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach(function(option) {

        const button = document.createElement("button");

        button.innerText = option;
        button.className = "option";

        button.onclick = function() {

            selectedAnswers[currentQuestion] = option;

            document.querySelectorAll(".option").forEach(function(btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            document.getElementById("feedback").innerText =
                "Answer selected 💗";

            document.getElementById("next-button").disabled = false;
        };

        optionsDiv.appendChild(button);
    });

}

function nextQuestion() {

    if (selectedAnswers[currentQuestion] === undefined) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.querySelector(".quiz-card").innerHTML = `
        <div class="heart">💗</div>
        <h1>Your Answers!</h1>
        <div id="results"></div>
        <p>Thank you for answering! 🥰</p>
        <button id="final-button" onclick="goToFinal()">
            FINAL SURPRISE 🎁
        </button>
    `;

    const results = document.getElementById("results");

    questions.forEach(function(q, index) {
        const item = document.createElement("p");

        item.innerText = (index + 1) + ". " +
            q.question + "\nYour answer: " +
            selectedAnswers[index];

        results.appendChild(item);
    });
}

function goToFinal() {
    window.location.href = "page6.html";
}

showQuestion();

